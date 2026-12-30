# Carrera 48 entre calles 99 y 100 · Villa Santos

Estas dos fichas tienen **nivel planta**. En [villa99](villa99.md) se contrastaron las direcciones, las distancias con La Castellana y los niveles declarados. Aquí se trasladan al modelo los contornos de © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright) bajo ODbL, con una cámara de calle y otra de cubierta para cada edificio.

| Vista superior | Planta | Superficie de la huella | Pisos y altura de juego |
| --- | --- | ---: | ---: |
| [Atenas](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-atenas-48&vista=planta) | [674278662](https://www.openstreetmap.org/way/674278662) | 457,81 m² | 6 · 18,72 m |
| [Plaza 99](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-plaza-99&vista=planta) | [751570671](https://www.openstreetmap.org/way/751570671) | 504,05 m² | 7 · 21,84 m |

Las superficies proceden del contorno del juego, redondeado a decímetros. La cota de cada losa se estima a razón de 3,12 m por nivel. Se conservan los dos centros y alturas de la capa de edificios. Las fachadas, el aspecto de las ventanas, la distribución de los vanos, los materiales, las puertas y la forma de la cubierta siguen **pendientes de fotografía**. Ninguno lleva un letrero ni un número de puerta inventado.

## [Atenas, carrera 48 #99-51](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-atenas-48)

El [anuncio de Protal en FincaRaíz](https://www.fincaraiz.com.co/apartamento-en-arriendo-en-villa-santos-barranquilla/194377652) identifica el edificio y el número. El texto también se publica en [Metrocuadrado](https://www.metrocuadrado.com/inmueble/arriendo-apartamento-barranquilla-villa-santos-3-habitaciones-3-banos/23444-M7133398) y en la [ficha de Imnobi](https://imnobi.com/propiedades/arriendo/apartamento/barranquilla/apartamento-3-habitaciones-villa-santos-barranquilla-c689afa9). Son copias de la misma oferta. Se menciona un apartamento de 115 m² en el cuarto piso, con estacionamiento cubierto y portería. El número de pisos se toma del [registro de ValorTotal](https://valortotal.com.co/edificio/barranquilla/carrera-48-99-51). Los veinte enlaces de la galería en Imnobi no devolvieron fotos consultables durante la revisión. Queda por confirmar que entre ellas haya una del frente.

La planta centrada en (−3559,9 / −903,3) tiene dos alas de 19,84 y 21,46 m de fondo. El travesaño central ocupa unos 7,82 × 6,67 m. Se mantienen los entrantes de la H hacia la 48 y hacia la 47 y el avance de unos 3,8 m de un ala sobre la otra en la 48. La ubicación de la portería en el travesaño y el garaje en el ala de menor cota se usa como aproximación. La cota del terreno cae unos 3,24 m de un extremo al otro del frente, de ahí la distinta altura aparente del zócalo.

## [Plaza 99, carrera 48 #99-17](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-plaza-99)

La [oferta de Arenas](https://co.inmuebles.eu.org/propiedad/43002-apartamento-en-venta-villa-santos-barranquilla) aporta la placa, una ubicación próxima al frente y la referencia a dos garajes de un apartamento de 83 m². El nombre y los pisos se cruzaron con [ValorTotal](https://valortotal.com.co/edificio/barranquilla/carrera-48-99-17) y las fuentes de villa99. Se representan dos plazas en el frente para situar esa referencia. La oferta no confirma si están juntas, en el nivel de la calle o en un sótano. El número de plazas del resto del edificio es desconocido.

El cuerpo de la calle ocupa unos 19,32 m de frente. A ambos lados quedan retranqueos de unos 6,62 y 9,10 m. Detrás se abre una hendidura de unos 3,76 × 6,26 m entre las alas. Se conserva el centro en (−3529,7 / −884,9). El uso de ese vacío como patio o circulación está por confirmar. No se situaron una piscina ni un gimnasio a partir de las etiquetas de la inmobiliaria.

## Prueba de geometría

Desde la raíz se puede ejecutar `node source/barranquilla/norte/prueba_villaPlantas48.mjs`. La prueba revisa los dos niveles de detalle. Sobre los 24 lados, un rayo vertical a 75 cm de cada lado del punto medio comprueba que el techo sigue el perímetro y deja abiertos los entrantes. Se contrasta el encuadre superior a proporción cuadrada y se comprueba que el centro de cada cámara alcance primero su edificio frente al otro.

El ensayo aislado dio 159 y 530 instancias para Atenas, 182 y 591 para Plaza 99. Los vértices muestreados en el juego por separado no invadieron las plantas vecinas. En detalle alto quedaron a 1,81 m o más del borde de calzada en Atenas y a 5,07 m o más en Plaza 99. No se comprobaron las oclusiones por tránsito o árboles de la escena completa.

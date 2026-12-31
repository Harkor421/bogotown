# Villa Santos · La doble hilera de la carrera 50

Los ocho edificios siguen con nivel **planta**. La [vista de los tres frentes](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-50-96a-91&vista=placas-50) queda frente a Baskonia y la [vista de los tres pares](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-50-96a-casa-central&vista=parejas) reúne cinco plantas nuevas y la [casa ya modelada junto al 59](villaFrente74.md). Cada una conserva sus vértices de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.

| OSM | Llegada | Niveles del mapa | Altura conservada | Arista de referencia |
| --- | --- | ---: | ---: | ---: |
| [683777936](https://www.openstreetmap.org/way/683777936) | [Casa tras la placa del 75](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-50-96a-75) | 2 | 6,24 m | 14,22 m |
| [683777937](https://www.openstreetmap.org/way/683777937) | [Casa hacia la calle 98](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-50-96a-105) | 2 | 6,24 m | 10,60 m |
| [683777938](https://www.openstreetmap.org/way/683777938) | [Frente entre dos casas](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-50-96a-91) | — | 6 m | 13,33 m |
| [683777944](https://www.openstreetmap.org/way/683777944) | [Anexo tras la casa del 59](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-50-patio-59) | — | 3,33 m | 10,74 m |
| [683777946](https://www.openstreetmap.org/way/683777946) | [Edificación junto al paso interior](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-50-patio-doble) | — | 6 m | 11,36 m |
| [683777947](https://www.openstreetmap.org/way/683777947) | [Casa frente a la torre](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-50-96a-casa-central) | 2 | 6,24 m | 10,96 m |
| [683777948](https://www.openstreetmap.org/way/683777948) | [Anexo interior de diez metros](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-50-patio-bajo) | — | 3,33 m | 10,51 m |
| [683777949](https://www.openstreetmap.org/way/683777949) | [Casa del último par de la cuadra](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-50-96a-casa-final) | 2 | 6,24 m | 11,72 m |

## Placas y separación entre cuerpos

La [capa de nomenclatura distrital](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105) permite contrastar la hilera sobre la 50. Para medir las distancias se usó el punto de la placa 96A-59 en (−3147,2, −1062,8) como origen, con giro local −0,483 rad. La placa 96A-75 cae en (−15,60, 0,62) frente a 683777936, que se extiende de −21,98 a −7,76. La del 96A-91 cae en (−31,56, 1,19) frente a 683777938, de −37,33 a −24,00. El [directorio de la carrera 50](https://www.planetacolombia.com/donado-martinez-magaly-F1608C70612D5) también consigna el 96A-91, sin acreditar una fachada ni un uso actual. El 105 es una referencia aproximada a la planta contigua hacia la calle 98.

Al otro lado del 59 queda una pareja de casas de dos niveles sobre la vía y otros dos cuerpos de altura provisional detrás. Los dos últimos se aproximan por el paso entre ellos de unos 4,1 m. El anexo corto 683777944 se recorre desde el patio de atrás. Se mantienen abiertos los tres intervalos que separan estos volúmenes de la [barra larga de la 49D](villaRetorno49.md). No se ha comprobado que compartan acceso, administración o propietario.

## Contraste de fotografías

- En la [quinta imagen de la vivienda del 74](https://cdn2.infocasas.com.uy/repo/img/6a67e8ec338fe_infocdn__psjxlzflgnm1hfacbcrxc9ysxcv4vhd3syfeluvtjpg.jpg) el recorte útil apunta a 683777945. Los dos anexos inmediatos están detrás y no se ve su entrada.
- La [galería de Baskonia](https://co.inmuebles.eu.org/propiedad/3081025-apartamento-en-arriendo-en-villa-santos-barranquilla) tiene una toma de balcón, pero reconoce el [lado de Forest Hills](villaCincuenta.md). No documenta las casas del otro lado de la 50.
- En [Rentola](https://rentola.co.com/listings/apartamento-carrera-50-96a-92-villa-santos-barranquilla-paa633a) constan otras trece referencias gráficas para el 96A-92. No se pudieron abrir. Las fotos de [La Rebeca](https://co.inmuebles.eu.org/propiedad/2024846-en-venta-amplio-apartamento-de-164-8m2-en-villa-santos-barranquilla) miran hacia el retorno de la 49D.

Los vanos, balcones, jardineras, detalles de los portones, texturas y accesos son estimaciones. Se evitan rótulos y no se traslada a otra casa el color visto en el 59. Queda pendiente una toma hacia las placas impares de la carrera 50.

## Prueba

Ejecutar `node source/barranquilla/norte/villaDoble50.mjs`. Se proyectan dieciocho encuadres por nivel de detalle, incluyendo los vecinos de la manzana. Dos barridos comprueban la presencia de los tres y seis cuerpos en las vistas de grupo. Las revisiones de vértices sobre el callejero y las plantas próximas dieron un margen mínimo de 3,51 m hasta el borde de la vía y ninguna invasión de otra planta. Se contaron 482 instancias a media distancia y 953 de cerca.

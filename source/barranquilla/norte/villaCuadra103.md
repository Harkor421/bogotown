# Casas de las calles 102 a 104 en Villa Santos

El módulo añade doce plantas. Cada una conserva su polígono, el retiro hacia la vía, el giro y la cota del terreno. En este lote **falta una foto directa de cada frente**. Los colores, vanos, portones, vegetación, altura de las barandas y división de los módulos se usan como aproximaciones de juego. Cada destino incluye una vista elevada para contrastar cubiertas y retranqueos. No se agregan rótulos, placas, cierres de vías ni calles nuevas.

## Calle 102 con carrera 50

El [contratista Imperobras](https://imperobras.blogspot.com/2010/04/?m=0) documenta para Jaime Arango Robledo & Cía. el proyecto de los bifamiliares Villa Santos IV y V de 2007, calle 102 #50-39. Son cuatro casas y 534,71 m² de teja californiana instalada sobre machimbre. [El aviso del primer bloque](https://imnobi.com/propiedades/venta/casa/barranquilla/casa-3-habitaciones-villa-santos-barranquilla-cb09705e) y la [ficha de sus fotos](villaBuhardillas.md) sitúan allí la vivienda 2. Esas fotos pertenecen a la planta 1244655620. El [anuncio de alquiler](https://rentola.co.com/listings/casa-calle-102-50-39-villa-santos-barranquilla-p3bacef) con la misma dirección no permite distinguir el bloque.

La pieza vecina 678022379 se alineó con la primera. El ancho de cada una ronda los 16,4 m, la profundidad es de 15,3 m y la separación lateral mide unos 1,8 m. Los dos cuerpos cuentan con tres niveles. La planta combinada de cerca de 500 m² es compatible con el orden de magnitud de la cubierta contratada. Esta coincidencia respalda la asociación y deja pendiente el alzado individual. La vivienda contigua orienta los hastiales, colores de ladrillo, bandas de madera, ventanales y garajes. No se atribuyen una segunda foto o un número de vivienda a este edificio.

## Quintas del Sol

La [descripción de los linderos en el certificado 040-384637](https://www.scribd.com/document/773069329/Certificado-de-Tradicion-y-Libertad-040-384637) sitúa este conjunto en calle 104 #50-55. Registra un terreno de 2.583,88 m² en la acera occidental de la calle 104 que da a las carreras 50 y 51B. Los frentes cortos son de 25 y 26 m, el largo sobre la calle suma 101,05 m. El certificado identifica tres plantas en la vivienda 7, pero se desconoce dónde se encuentra dentro de la hilera.

Las tres huellas 751953595, 751953596 y 751953597 forman una sucesión de 90,6 m de extremo a extremo en esa acera. Se conservaron el muro compartido de los primeros dos cuerpos, el desplazamiento de 4,5 m del frente central y la separación aproximada de 1,7 m antes del cuerpo norte. La partición en diez módulos de juego es tentativa. Se mantuvieron dos niveles en los tres sectores por el registro central y la falta de información individual sobre las cubiertas. La tercera planta descrita en la escritura queda pendiente de localización.

El [marcador público de Quintas del Sol](https://www.google.com/maps/search/?api=1&query=Conjunto+Residencial+Quintas+del+Sol&query_place_id=ChIJ2c_UOAAt9I4RL8gpXOFPIe8) remite a la acera contraria, junto a la placa 50-58. Se dio más peso a la descripción de los linderos y a la hilera de volúmenes adosados. La identificación se mantiene como probable para no asignar una portería sin pruebas.

## Registro de las doce huellas

Cartografía de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) y geometría de las capas de patios y numeración del juego. Las claves de la primera columna identifican las plantas OSM. Todas se registran a nivel **planta**.

| Huella | Destino | Datos conservados y límites |
| --- | --- | --- |
| 678022379 | villa-102-par | Par de casas hacia la 102, techo según el contratista. Fachada por analogía con 1244655620. |
| 751953595 | villa-quintas-sur | Extremo junto a la 50. Frente de 33,9 m con tres salientes traseros. |
| 751953596 | villa-quintas-centro | Tramo de 21,1 m, dos niveles en los datos de partida. |
| 751953597 | villa-quintas-norte | Extremo de 33,9 m hacia la 51B. Se dejan libres las escotaduras traseras. |
| 678023892 | villa-104-entrantes | Tres niveles, dos huecos hacia la calle y un quiebre menor en el saliente central según la capa 310, pieza 27133. |
| 678023890 | villa-103-peniel | Tres niveles en la acera de [Peniel](villaPeniel.md), sin asignar el marcador 50-39 que cae fuera de la planta. |
| 678023891 | villa-103-50-15 | Dos niveles. La dirección de la placa 50-15 de la calle 103 cae en la mitad de la fachada hacia la 50. |
| 678023893 | villa-104-entre | Dos niveles y un frente de 16,86 m, retranqueado respecto a los salientes de 678023892. |
| 678023894 | villa-104-fondo | Dos niveles y 10,2 m de frente. Se mantiene anónima pese a la proximidad de la 50-58. |
| 678023895 | villa-104-51b | Cuerpo de 12,5 m de ancho y unos 15,3 m de fondo, dos plantas provisionales. |
| 751956995 | villa-50-patio-103 | Dos niveles, contorno corregido de 14 vértices de la pieza 27134 del inventario de patios. |
| 751956997 | villa-51b-retiro | Tres niveles en L, se conserva el retranqueo de 6,5 m hacia la 51B. |

También se consultaron [las fotos de Vivesco](https://www.vivesco.co/el-mejor-lote-para-tu-proyecto-inmobiliario-estrato-5-en-el-barrio-villa-santos-2/) y los anuncios de la zona. Las tomas de la carrera 51B permiten reconocer las torres, pero el arbolado y los edificios de la primera línea ocultan estas casas. No se usan como evidencia del frente.

## Ensayo con la capa de patios

`node source/barranquilla/norte/prueba_villaCuadra103.mjs` carga Three, el taller y los binarios del terreno, numeración, casas, huellas y patios. Comprueba que las doce extrusiones contienen todos los vértices de las plantas ajustadas con un margen de un milímetro de juego. Examina las instancias, las distancias a la calle, las vistas vecinas y los dos encuadres por destino. Pasaron 24 vistas en cada nivel de detalle. El ensayo geométrico deja pendiente el contraste fotográfico.

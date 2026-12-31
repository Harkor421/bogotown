# Frente a Villa Santoral, carrera 50 con calle 109

En las fotos de Castellana 51 se ven casas terminadas al otro lado del conjunto de tejas. La cámara está sobre el frente de obra. El conjunto de tejas, su portería y el vaso turquesa ya están en [Villa Castelo y Villa Santoral](villasPatios.md). Las cuatro plantas de esta ficha quedan del **otro lado de la carrera 50**, en dos manzanas.

## Fotos y controles

Se compararon los partes de la [Constructora Bolívar](https://www.constructorabolivar.com/avance-de-obra/barranquilla/castellana-51). Son tomas fotográficas de la obra y su entorno. No se usaron perspectivas de venta. En la esquina de la primera manzana se distinguen un techo gris relativamente ancho, un frente alto blanco, una franja oscura horizontal y un reborde claro que vuelve a la esquina. Pasando la calle aparece un paño de teja rojiza que solo cubre parte de la superficie clara, con vanos oscuros debajo. Dos cuerpos cercanos se superponen en la foto.

| Toma | Franja gris y blanco de la esquina de la 108 | Teja a partir de la 109 |
| --- | --- | --- |
| [Abril, foto 2](https://cbolivarstorageprod.blob.core.windows.net/files-v2/2026-05/CASTELLANA%2051%202.webp), 768 × 512 | Centro observado hacia (600,61). El centro proyectado de la cubierta cae en (596,55). | Teja hacia (677,80). La cumbrera proyecta en (677,80). |
| [Mayo, foto 3](https://cbolivarstoragedev.blob.core.windows.net/fileslive-2023-20-11/imagenes/proyectos/avance-obra/avance-de-obra-mayo-castellan-51-3.webp), 1000 × 667 | Centro hacia (816,32). El centro proyectado cae en (799,32). | Teja hacia (937,65). La cumbrera proyecta en (918,67). |
| [Agosto, foto 4](https://cbolivarstorageprod.blob.core.windows.net/files-v2/2026-09/CASTELLANA%204.webp), 768 × 512 | Centro hacia (602,59). La proyección da (601,59). | Teja hacia (683,81). La proyección da (682,81). |

Se cuentan píxeles desde arriba a la izquierda. En abril y agosto se ajustaron cámaras a unas catorce referencias en los remates de las hileras de teja, los bordes de las casas con paneles y las dos piscinas de Santoral. Los residuos de ese ajuste rondan 6 px. Para mayo se conservó la cámara de la ficha anterior. La diferencia de 17 a 20 px en esa toma aconseja usar la secuencia de casas y la separación por la 109, no proyectar cada vano por separado. Las fotografías tienen poca resolución en el fondo y ángulos parecidos. La asignación a cada huella es probable.

## Recorrido y límites

Las plantas son de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright). Las placas de la numeración distrital ayudan a orientar la cuadra. No se pusieron números sobre las puertas.

| Planta | Vista | Alcance |
| --- | --- | --- |
| [707107797](https://www.openstreetmap.org/way/707107797) | [Balcón de la 50](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-terraza-108&vista=balcon) | Detalle parcial. Tres niveles en el mapa. Se modeló la franja alta como terraza retranqueada con baranda y losa clara bajo la cubierta gris. El cierre, la modulación y los vanos inferiores se estiman. La finca de atrás [624212971](https://www.openstreetmap.org/way/624212971) se conserva aparte. |
| [707107807](https://www.openstreetmap.org/way/707107807) | [La zona de teja](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-teja-109&vista=esquina) | Detalle parcial. La placa KR 50 109-17 se proyecta a 7,51 m del eje de la planta, dentro de sus 18,50 m de ancho. La teja sobre el tramo con vanos oscuros se interpreta como cubierta de una terraza. Se estiman los pilares, el retranqueo y los cuatro faldones. Altura en la cumbrera 6,798 m. |
| [707107806](https://www.openstreetmap.org/way/707107806) | [Costado angosto](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-teja-109&vista=losa) | Planta. La placa KR 50 109-33 se proyecta a 1,54 m del eje de los 7,01 m de ancho. No se deslinda su cubierta de la de teja en la foto. Dos niveles y posición de mapa, acabado provisional. |
| [707107808](https://www.openstreetmap.org/way/707107808) | [Costado hacia el solar](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-retorno-109) | Planta. Se separó la casa de la 109 del volumen esquinero. La placa CL 109 49E-87 está 0,29 m a la derecha del eje de la planta. Las cubiertas claras del fondo podrían incluir esta casa. No hay foto que aísle su frente. |

Las plantas bajas, sus ventanas y puertas, los acabados y las caras ocultas de las cuatro casas necesitan una visita de calle o fotos adicionales. La [vista desde el solar de la 109](villaSolar109.md) mira hacia la 110 y no da esa información.

## Prueba

Ejecutar `node source/barranquilla/norte/prueba_villaFrente50.mjs`. Se comprueban los centros y los contornos, la numeración disponible, el margen a la calzada y las otras plantas, y ocho encuadres con Santoral, Castelo y el solar presentes. La intersección sobre la unión de cada base y su planta dio entre 98,81 y 99,18 % al muestrear cada 20 cm. La prueba proyecta las dos cubiertas y lanza los rayos de las tres fotos hacia las mallas dibujadas a las dos distancias. Esto controla si hay geometría interpuesta entre los conjuntos, sin simular la vegetación exterior del escenario completo.

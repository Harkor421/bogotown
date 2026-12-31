# Carrera 64B vista desde Monza

La [galería de Monza](https://cl.theinformationspot.com/c/barranquilla/edificio/edificio-monza) identifica el edificio del fotógrafo. La [foto desde Monza](https://lh5.googleusercontent.com/p/AF1QipNrjF02ldvilMNRZqnbch6yHNy_M9zLzviTH8WB=w640-k-no) mira a la acera opuesta. El juego incluye geometría original y conserva el enlace a la referencia. Los números cercanos del Distrito sirven para ubicar el tramo. No se alcanzan a leer las placas de las casas.

| Posición en la imagen | Planta de OpenStreetMap | Parte que se ve | Límites de la reconstrucción |
| --- | --- | --- | --- |
| [Centro](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-balcon-64b&vista=galeria) | [674264157](https://www.openstreetmap.org/way/674264157) | Dos alas claras, teja gris, pasamanos curvo, ventanal vertical en el eje y un portón de madera a la derecha | Dos pisos, 6,24 m de referencia y unos 7,5 m en la parte posterior más alta. El patio, las columnas y el acceso a nivel de suelo se completan por proporción. |
| [Derecha](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-gris-64b&vista=toldos) | [674264158](https://www.openstreetmap.org/way/674264158) | Ventana superior y perfil ondulado de los toldos, cubierta y pretil | Se estiman dos niveles de 6,24 m en total. Posición de la caseta, mitad derecha y planta baja por verificar. |
| [Izquierda](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-teja-64b&vista=tejas) | [674264156](https://www.openstreetmap.org/way/674264156) | Dos paños de tejas de color naranja detrás de la vegetación | Se conserva la altura de inventario de 6 m sin confirmar pisos. La distribución de vanos es tentativa. |

## Alineación

La hendidura de la planta central, la secuencia de las tres cubiertas y la posición del bloque amarillo al fondo son los controles de ubicación. El ajuste de la [vista completa](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-balcon-64b&vista=monza) se hizo con 14 marcas de la casa y 3 del edificio de fondo sobre un cuadrado de 640 × 640. La cámara queda a 14,296 m sobre la cota de referencia de Monza, con un campo de 57,30°. El error cuadrático medio de reproyección es de 15,81 px. Mide el ajuste a esta única fotografía. Sigue abierta la confirmación de las tres asignaciones desde la calle.

La prueba `node source/barranquilla/norte/rioBalcon64.mjs` carga los dos niveles de detalle por separado con Monza y el fondo de la 64C. Comprueba nueve vistas, la reproyección, la visibilidad de los puntos de la casa central y las coordenadas de las mallas. El cierre de la puerta ocupa una franja independiente en el hueco entre alas. La parte libre del patio conserva el recorte del mapa.

Plantas © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright).

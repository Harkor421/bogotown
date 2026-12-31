# Alameda 100-46 · Escalinata de la carrera 47 y recepción

La [galería del proyecto de Impulso Urbano](https://www.impulsourbano.com/alameda/) identifica el conjunto de la carrera 47 #100-14. La [toma aérea](https://www.impulsourbano.com/alameda/img/fachada_alamedas.jpg) muestra el acceso cubierto al pie de la torre de la 47, [751892514](https://www.openstreetmap.org/way/751892514), y la terraza de agua al pie de la torre de la 100. En ambos ángulos de la entrada se lee Alameda 100-46. El nombre y el dibujo de los números diferencian el vestíbulo del que corresponde a [Alameda Towers](villaAlamedaAcceso.md).

## Desde la calle

La [foto 03, 1000 × 667](https://www.impulsourbano.com/imagenes/Alameda100-46-exteriores/Alameda_100-46_03.jpg) permite situar la marquesina respecto a los tres primeros niveles de vivienda. El pilar izquierdo queda bajo el extremo derecho del balcón largo. El segundo pilar coincide con el tramo izquierdo del balcón estrecho. A su derecha continúan el último paño de vidrio y el muro con reja blanca. Se ven dos alturas de jardín, una baranda que se inclina hacia la derecha, el descanso con antepecho oscuro y los peldaños de piedra. Se incorporan los marcos, tiradores, travesaños, rejas, arbustos y juntas de ladrillo.

La [vista de la escalinata](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-alameda-100&vista=escalera) usa el origen (−3745,43, −948,28), giro −0,49 rad y eje u a la derecha del observador de la fachada. Al comparar el frente anterior con los balcones, el centro de la escalera pasó de u = 0,69 a 4,36 m y el centro del letrero de 9,36 a 13,38 m. La cota superior de los peldaños queda a 1,54 m sobre el origen. Las alturas de ambos extremos se adaptan al terreno. La visita a pie original permanece en (−3728, −913).

## Desde la sala

La [foto 06, 768 × 512](https://www.impulsourbano.com/imagenes/Alameda100-46-exteriores/Alameda_100-46_06.jpg) muestra el mostrador color crema con bordes oscuros, el letrero sobre un revestimiento claro a franjas, la columna de sección cuadrada, el piso oscuro, una jardinera baja y el cielo raso retranqueado. Los cuatro peldaños de la derecha dan a una puerta junto a una ventana de dos hojas sobre ladrillo. El modelo abre esa ventana al espacio entre las torres por la posición de los cristales y el exterior que se alcanza a ver detrás. Se usa la [vista de recepción](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-alameda-100&vista=recepcion).

Las fotos no establecen la planta completa. La separación entre las puertas y el mostrador, el recorrido exacto de la rampa lateral, las proporciones del sofá a la izquierda de la entrada y el uso del espacio al fondo son estimaciones. Se conserva cerrada la entrada para el recorrido libre y se incorpora una cámara de consulta al interior. El patio de juegos tras la ventana se aprecia parcialmente en la foto y queda pendiente de identificación detallada.

## Prueba reproducible

Ejecutar `node source/barranquilla/norte/prueba_villaEntradaAlameda100.mjs` desde la raíz. Con dos niveles de detalle se comprueba el letrero desde la llegada, las mallas, los centros en formato de teléfono y escritorio y la posición proyectada de 53 marcas.

| Foto | Puntos | Error cuadrático medio | Puntos sin obstáculos próximos en detalle cercano |
| --- | ---: | ---: | ---: |
| Escalinata | 30 | 8,12 px | 28 |
| Recepción | 23 | 4,81 px | 19 |

La proyección de control usa los puntos de ajuste de las dos fotos. Los extremos de columna, escalones y esquinas que quedan detrás de otras piezas se comprueban por intersección con el rayo completo. Las pruebas del [minifútbol](villaAlamedaCancha.md) y del [acceso de Alameda Towers](villaAlamedaAcceso.md) mantienen sus resultados con estos cambios.

# Torre blanca detrás del centro de eventos de American Golf

[Modelo](../../../dist/barranquilla/rioBlanca58.js) de la [planta 697240950](https://www.openstreetmap.org/way/697240950) en la carrera 58, entre calles 82 y 84. La [vista de la calle 82](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-blanca-58&vista=calle82) muestra el alzado que se puede comparar con las fotografías. La identificación de la planta es probable. La cobertura es **parcial** y el nombre es descriptivo.

## Dos ángulos del mismo costado

En la [foto de la galería oficial del hotel](https://www.hotelamericangolf.com/templates/cadenas/smartnew/images/fotos_hotels/SYN1379/photos/slide.jpg), por encima del muro de colores, se distingue una esquina acristalada curva y una ventana ancha turquesa. Siguen un vano más estrecho, dos ranuras altas en pareja, otra ventana con persiana y los cantos de unos balcones. La [diagonal publicada en Agoda](https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/497360903.jpg?k=5673adc7e9b6c43f97cdaccc771d928962bad401ce0225951831a356e1901217&o=) muestra los mismos pares y la persiana cerrada de la derecha. Se distingue mejor el hueco en sombra bajo cada losa curva. El [centro de eventos](https://www.hotelamericangolf.com/galeria.html), el vitral y el edificio amarillo del fondo se repiten en la [segunda ficha](https://www.agoda.com/hotel-american-golf/hotel/barranquilla-co.html).

El modelo se puede examinar desde [los balcones](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-blanca-58&vista=balcones), [la esquina curva](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-blanca-58&vista=curva) y [las franjas de ventanas](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-blanca-58&vista=lateral). El vidrio, la persiana, las juntas y los antepechos son geometría local. Las fotos se usan como referencia y no se incluyen en el juego.

## Comprobación de posición

El ajuste de ambas fotos usa el marco local de [American Golf](rioAmerican82.md), con el centro en (−1265,9 / −1089,8) y ángulo de 1,24 rad. Como controles se tomaron los extremos de aleros, los ejes del vitral y de la marquesina y la cubierta clara de [L’Angolo](rioNegocios.md). Las fórmulas de proyección para un punto `(u,h,v)` en metros y una cámara `(U,H,V)` usan la mitad de la anchura y de la altura de la foto como origen de la proyección.

```js
const d=(u-U)*Math.sin(a)-(v-V)*Math.cos(a)
const m=(u-U)*Math.cos(a)+(v-V)*Math.sin(a)
const l=d*Math.cos(b)+(h-H)*Math.sin(b)
const g=d*Math.sin(b)-(h-H)*Math.cos(b)
const x=W/2+f*(m*Math.cos(r)-g*Math.sin(r))/l
const y=T/2+f*(m*Math.sin(r)+g*Math.cos(r))/l
```

| Foto y tamaño W × T | U / H / V | Giro a / elevación b / rotación r en rad | Focal f en px |
|---|---|---|---|
| Hotel, 512 × 363 | 0,551 / 0,763 / 45,843 | 0,25749 / 0,20595 / −0,00277 | 506,22 |
| Agoda, 768 × 576 | −7,319 / 0,942 / 44,622 | 0,46788 / 0,26242 / −0,01422 | 812,69 |

El marco del edificio tiene centro en (−1301,3 / −1094,3), giro 1,128 rad y cota de suelo 0,58 m superior al punto del hotel. Las plantas y calles son de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). Se mantuvieron los dos extremos del rectángulo de 35,5 × 14,5 m como partes bajas. El tramo alto de unos 22 m explica la anchura visible. Los siguientes valores están en píxeles, medidos desde la izquierda y desde arriba.

| Punto | Hotel, cálculo y foto | Agoda, cálculo y foto |
|---|---|---|
| Esquina de vidrio a la altura del primer par visible | 10 / 5 frente a 9 / 5 | Fuera del cuadro |
| Centro del primer par visible de ranuras | 95 / 4 frente a 92 / 4 | 43 / 35 frente a 58 / 17 |
| Borde del balcón alto | Columna 156 frente a 151 junto al borde de imagen | 145 / 20 frente a 146 / 22 |
| Sexto par de ranuras | Detrás del hotel | 24 / 207 frente a 24 / 204 |

No es una triangulación de precisión. La separación de ambas cámaras es pequeña y los errores del segundo encuadre llegan a media planta en la fila superior. Se ajustó el ritmo de las ventanas a unos 3,34 m, cerca de 21 y 35 píxeles por planta en las dos fotos. Se eligieron **14 niveles y 46,8 m** de cuerpo por la elevación que resulta para las filas altas y el remate visible de los balcones. No se ve la cubierta entera ni se pueden contar todos los pisos. La altura anterior era la predeterminada de 6 m sin dato de niveles.

La [planta anterior](https://www.openstreetmap.org/way/697240951), más próxima al hotel, solo alcanza aproximadamente la columna 42 en la primera toma a la altura de esas ventanas. En la segunda queda a la izquierda del cuadro. No se le asigna la torre y se deja pendiente la placa de Palma Rosa. La [otra torre hacia la calle 84](rioTrasCatalunya.md) se distingue por los paños de ladrillo y las franjas claras. Los fondos, el acceso, los extremos bajos y la continuación de los huecos hacia las plantas inferiores de esta torre blanca son aproximaciones. Faltan una foto de frente en la carrera 58 y una placa legible.

## Costado hacia la carrera 59

La [toma de la galería de L’Angolo](https://www.vivesco.co/wp-content/uploads/2025/10/1000366584.jpg) publicada por [Vivesco](https://www.vivesco.co/langolo-59-elegancia-y-exclusividad-en-cada-rincon/) permite ver parte del costado derecho. Entre las columnas 400 y 535 de la foto de 800 px se ven las barandas curvadas, un paño turquesa ancho por piso, una zona blanca sin vanos y un par de huecos pequeños al volver la esquina. El edificio aparece a la derecha del [cuerpo gris de American Golf](rioAmerican82.md). Esa posición y la continuidad de los cantos curvos vistos desde la 82 hacen probable la correspondencia.

La [nueva cámara](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-blanca-58&vista=patio82) mira desde la misma posición que el encuadre del patio del hotel. Los tres huecos pequeños que se habían supuesto en el lateral corto se sustituyen por un ventanal de unos 3 m dividido en cuatro, con una franja inferior. Se conserva el paño liso a la derecha y se reduce el tamaño de los dos vanos de la esquina trasera. La cantidad de perfiles, los tonos oscuros en los pisos bajos, los huecos de la espalda y la continuación de este ritmo fuera de la foto son aproximaciones. No se cambiaron los niveles, las alturas ni la atribución de las plantas vecinas.

## Prueba

Se desplazaron las dos cámaras de la calle 82 unos 13 m hacia el hotel con respecto al ajuste fotográfico para sacarlas de la planta de enfrente. La cámara de la carrera 58 permanece en el eje de la vía. La [prueba de la manzana](prueba_americanPatio.mjs) incluye la torre, el hotel, L’Angolo, la torre de ladrillo y los seis modelos contiguos de [Palmarosa](rioPalmarosa.md). Los seis encuadres de la torre alcanzan el modelo en las dos calidades. El rayo central de la nueva vista llega al paño turquesa y los vértices revisados quedan fuera de las otras plantas. El más próximo a una calzada mantiene 2,03 m de margen. Se contaron 734 instancias a media distancia y 1920 de cerca.

# Hotel Dann Carlton en la Calle 98

La vista `dann-carlton` mira desde el lado de Buenavista hacia la esquina del
hotel que da a la Carrera 52C. La dirección publicada por el hotel es Calle 98
# 52B-10. La entrada vehicular y la marquesina quedan sobre la Calle 98.

## Referencias visuales

| Fuente | Rasgos tomados de la referencia |
| --- | --- |
| [Sitio oficial del hotel](https://www.danncarltonbaq.co/) y [vista aérea del conjunto](https://image-tc.galaxy.tf/wijpeg-diy0kly7f86oi6i1oq3noihzb/fachada-aerea-01.jpg?width=1920) | Dos torres paralelas, nueve franjas de ventanas sobre los zócalos, cubiertas verdes, restaurante circular El Giratorio, terraza de servicio y piscina entre los bloques. |
| [Universidad Santo Tomás, sede de la Cumbre de Visionarios](https://cumbredevisionarios.usta.edu.co/index.php/lugar) y [fotografía de la esquina](https://cumbredevisionarios.usta.edu.co/images/2024/07/24/hotel-dann-carlton-barranquilla-3.jpg) | Seis arcos en el costado de la primera torre y tres bajo el voladizo, remates de piedra, escalinata de ladrillo, monolito del hotel, palmas y jardín. |
| [Vista desde la calle publicada con la ficha del hotel](https://hotelesbarranquilla.co/hotel-dann-carlton-barranquilla-y-centro-de-convenciones) y [foto frontal oblicua](https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/640510787.jpg?k=08c1f81295c5cb85e0ca776469c1ba4587313f9fafde46ff45267771e4d1ea01&o=) | Secuencia de ventanales sencillos y pareados, cambio de plano de la fachada, volumen redondeado y llegada cubierta. |
| [Expedia, fotografía de las dos torres](https://images.trvl-media.com/lodging/2000000/1490000/1486600/1486534/bdfd70a5.jpg?impolicy=resizecrop&ra=fit&rw=1200) | Proporciones del zócalo hacia la calle, desnivel del sótano, separación de las torres y posición de la marquesina. |

Las fotografías se consultaron como referencia. La escena se construye con
geometría y colores propios en `dist/barranquilla/corredor.js`. No incorpora
las imágenes ni solicita recursos externos al ejecutar el juego.

## Planta y escala

La cartografía del proyecto procede de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright).
Las coordenadas del origen de la puerta son `(-2951.4, -1427.4)` en metros locales.
El modelo gira −2,0076 radianes. En sus ejes de trabajo, la Calle 98 queda
hacia +Z y la Carrera 52C hacia −X.

| Elemento | Medida de referencia sobre la planta local |
| --- | --- |
| [Torre de la Calle 98](https://www.openstreetmap.org/way/444793274) | Frente de 54,2 m y planta en L. |
| [Segunda torre](https://www.openstreetmap.org/way/683338704) | Planta de 52,8 × 22,9 m con un giro adicional de 3,36°. |
| [Marquesina](https://www.openstreetmap.org/way/1088946865) y [carril de llegada](https://www.openstreetmap.org/way/1088946864) | Techo de 6,2 × 11,3 m con apoyos a ambos lados del carril. |
| [Zona de piscina](https://www.openstreetmap.org/way/694006134) | Posición en el patio. La fotografía guía el perfil curvo del vaso. |

La cota de la entrada es común a las dos torres. El terreno desciende hacia
la piscina y deja visible una parte del sótano. El modelo sustituye únicamente
las dos representaciones cercanas de las torres, conserva la cartografía y
agrega una colisión baja en la plataforma elevada de la piscina.

La altura de las plantas, las dimensiones de los vanos, la distribución de
los equipos de cubierta, los paños menos visibles y la jardinería son
aproximaciones visuales. La representación cubre el exterior. El restaurante
es un volumen fijo. La piscina y las terrazas se ven desde arriba.

## Comprobación local

Ejecutar desde la raíz del proyecto con Node.js 20 o posterior.

```sh
node source/barranquilla/norte/prueba_corredor.mjs
```

La prueba carga el terreno, comprueba las dos huellas sustituidas, las rutas a
pie y en auto desde Ventana al Mundo, la entrada vehicular y la plataforma.
También comprueba que las transformaciones sean finitas y que el rayo central
en ambos niveles de detalle alcance la torre a unos 36,4 m de la cámara.

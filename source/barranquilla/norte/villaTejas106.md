# Las dos casas frente a la carrera 50, entre calles 106 y 105

La [panorámica del GHL Hotel Barranquilla](https://res.cloudinary.com/logicaghl/image/upload/v1688588281/home_horizontal_h5_L_Hj_Z2_abbca7c999.jpg) publicada por [el hotel](https://en.ghlgrandbarranquilla.com/) alcanza dos fachadas altas de Villa Santos en el borde inferior derecho. El [otro encuadre nocturno de la fachada del hotel](https://www.atrapalo.com.co/hoteles/picture/l/1462/9/2/303767941.jpg) ayuda a ubicar la primera cubierta frente al centro comercial, aunque corta las ventanas. Se utilizó la panorámica como referencia externa. El juego genera los materiales y la geometría sin descargar imágenes.

| Destino | Planta y punto interior | Altura en el modelo | Evidencia |
| --- | --- | --- | --- |
| `villa-tejas-106` | [676311614](https://www.openstreetmap.org/way/676311614), −3967 / −1466,2 | 2 plantas, 7,173 m | Planta alta parcial del costado de la 50, banda de teja y cubierta de esquina |
| `villa-tejas-50` | [676311613](https://www.openstreetmap.org/way/676311613), −3952,4 / −1466,5 | 2 plantas, 8,273 m | Planta alta parcial sobre la 50, balcón, aguilón central y cubierta lateral |

## Cómo se asignaron las dos vistas

El plano de calle distingue la torre del hotel sobre la 106, el costado largo de Gran Boulevard y el frente opuesto del supermercado de la misma cuadra, situados en [VILLA.md](VILLA.md). Esos puntos determinan cuál es la esquina próxima al fotógrafo y el sentido de avance hacia la 105. En una copia de 1200 píxeles de ancho de la panorámica, la primera cubierta ocupa aproximadamente x = 610 a 739 y la segunda x = 730 a 960. La primera interrumpe la vista de la esquina inferior izquierda de la segunda. Al ensayar una proyección oblicua con los ejes del hotel y el centro comercial, las dos plantas caen en ese orden en el primer plano. La perspectiva y los márgenes del recorte no permiten medir alturas ni anchos de ventana.

- **Esquina.** La pista local de numeración `CL 106 50-14` se sitúa en −3978,8 / −1470,9. Su perpendicular a la calle alcanza la primera casa, antes del cuerpo de [Cheveronni en el 50-30](https://www.waze.com/es/live-map/directions/co/atlantico/barranquilla/cheveronni?to=place.ChIJ8e2mnZot9I4R8HQ7cjWeKvI). En la foto se ven el volumen blanco con ventana de dos hojas y divisiones horizontales, una pequeña escotadura, un paño de menor tamaño y una franja rojiza entre plantas. Sobre la cubierta se distinguen dos remates oscuros y una trama clara sobre un plano oscuro. Su función y su material exacto quedan pendientes. Los dos niveles se deducen de la ventana superior y de la banda intermedia que separa el comienzo del vano inferior.
- **Casa contigua.** La pista `KR 50 105-24` está en −3959,5 / −1453,4, frente a la segunda planta cartográfica. En esta ya constan dos niveles. Se escalonó la parte posterior en los dos retranqueos de su contorno. El caballete es paralelo a la carrera 50, con testero claro y tres salientes cortos en el alero. Se distingue un arco bajo el aguilón del centro, baranda oscura y vanos altos a los lados. La separación de las hojas y las proporciones de los paños son estimaciones.

Las direcciones son pistas de posición. Las placas de estas dos viviendas no se leen en la foto. La toma tampoco muestra el piso bajo completo, los accesos, los jardines ni las caras posteriores. Estos elementos se aproximan y no se atribuyen nombres de residentes ni negocios. Las otras cubiertas, las plantas de la 105 y el modelo del café mantienen su tratamiento anterior.

## Comprobación

Se combinaron las dos geometrías para revisar su silueta y se ensayó cada cámara con el terreno, las mallas de Three.js y ambos niveles de detalle. El primer contorno alcanzado en cada dirección es el previsto. Las matrices y colores se mantuvieron finitos y los rayos interceptaron ambas fachadas. Se contaron 62/155 instancias en la esquina y 79/152 en la vecina. El muestreo de centros y extremos de las cajas de las instancias no alcanzó otras plantas ni las calzadas. Los márgenes mínimos de cada modelo respecto a la vía fueron 4,41 y 10,63 m. La prueba se hizo en memoria y conserva la colisión de las dos huellas originales.

Plantas © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Datos de posición según el recorte local del juego.

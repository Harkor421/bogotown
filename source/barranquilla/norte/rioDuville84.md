# Riomar desde la torre 1 de Duville

Se añaden nueve destinos en el tramo de las carreras 59 y 59B entre las calles 84 y 85. Dos tienen un frente visible desde el aire y siete se documentan por el costado, el fondo o la cubierta. **Los nueve siguen parciales.** El juego conserva sus propias mallas. La foto externa se consulta solo mediante un enlace.

## Referencias y ajuste

En la [galería de Duville de Urbatic Homes](https://urbatichomes.com/property/duville-barranquilla/) se identificó la [panorámica T1 Pano1 A](https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T1-Pano1-A.jpg). El [plano general](https://urbatichomes.com/wp-content/uploads/2022/02/URBANISMO.jpg) ubica la torre 1 sobre la carrera 59B. A la izquierda de la foto se reconoce la torre en obras del lado de Vivace y la calle 84 cruzando la 59B. La carrera 59 pasa por detrás de la cancha de tenis elevada. La [toma T1 Pano1a A](https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T1-Pano1a-A.jpg) mira en otra dirección. La fecha de carga de la galería no acredita la fecha de la toma.

Los centros se proyectaron en la foto de 1000 × 563 píxeles con origen en la esquina superior izquierda. Las plantas proceden de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). Todas las claves llevan el prefijo `osm_-6005_`. Los números de vía próximos del inventario sirven para comprobar la secuencia y pueden corresponder a un acceso vecino.

| Destino | Planta | Centro del juego X, Z | Centro proyectado u, v | Altura del cuerpo |
| --- | --- | --- | --- | --- |
| `riomar-playa-blanca` | [697242590](https://www.openstreetmap.org/way/697242590) | −1289,4 / −1233,7 | 270 / 367 | 28,08 m |
| `riomar-turin` | [697242589](https://www.openstreetmap.org/way/697242589) | −1310,7 / −1213,1 | 364 / 415 | 12,48 m |
| `riomar-gris-84` | [697242592](https://www.openstreetmap.org/way/697242592) | −1324,6 / −1195,8 | 430 / 406 | 12,48 m |
| `riomar-cubierta-39` | [697242588](https://www.openstreetmap.org/way/697242588) | −1309,5 / −1240,7 | 294 / 470 | 5,98 m |
| `riomar-ala-61` | [697242587](https://www.openstreetmap.org/way/697242587) | −1335,6 / −1251,4 | 343 / 540 | 6,24 m |
| `riomar-patio-42` | [697242593](https://www.openstreetmap.org/way/697242593) | −1343,9 / −1214,4 | 463 / 462 | 6,24 m |
| `riomar-terraza-115` | [696668462](https://www.openstreetmap.org/way/696668462) | −1425,6 / −1193,6 | 744 / 408 | 7,603 m |
| `riomar-palmas-133` | [696668458](https://www.openstreetmap.org/way/696668458) | −1457,7 / −1210,5 | 851 / 403 | 6,547 m |
| `riomar-patios-178` | [674911424](https://www.openstreetmap.org/way/674911424) | −1447,8 / −1261,8 | 972 / 467 | 6,321 m |

La vista abarca un ángulo grande y las calles se curvan en la imagen. Para reproducir el ajuste cilíndrico aproximado se parte de la primera torre, en (−1381,3, −1320,2). Las coordenadas `x` y `z` están en el sistema del juego y `h` es la altura de la parte que se quiere localizar.

```js
const X=x+1381.3,Z=z+1320.2
const U=X*Math.cos(.42)+Z*Math.sin(.42)-11.964
const V=-X*Math.sin(.42)+Z*Math.cos(.42)-17.689
const u=500+348.879*(Math.atan2(V,U)-.8791156)
const v=280.138+348.879*(55.4-h-cota(x,z)+62.3)/Math.hypot(U,V)
```

Se usaron las esquinas de la torre blanca, cruces de vías, los retranqueos de la torre naranja, linderos de cubiertas, esquinas de la cancha y un punto de horizonte. El error cuadrático medio ponderado de los 22 controles ronda 11 píxeles. La altura elegida, el arbolado y el tipo de proyección afectan el ajuste. Sirve para contrastar la secuencia y los quiebres de los volúmenes. No permite leer números, medir las alturas con precisión ni confirmar la distribución de los interiores.

## Los edificios junto a la calle 84

**Playa Blanca.** La [ficha de Waze](https://www.waze.com/es/live-map/directions/edificio-playa-blanca-carrera-59-b-84-15-barranquilla?to=place.w.186908782.1869022285.2117368) y el [marcador de la carrera 59B #84-15](https://www.google.com/maps/search/?api=1&query=Edificio%20Playa%20Blanca%2C%20Barranquilla&query_place_id=ChIJUezHfgAt9I4RmL_3bstD5qs) coinciden en el nombre y la dirección. El punto queda junto al lado corto del bloque, hacia la calle, a unos 18 m del centro. En la vista `ventanas` se reproducen nueve filas de aberturas de la cara larga, los vanos horizontales del centro, los paños verticales blancos y el casetón sobre la azotea. El conteo concuerda con el inventario. Se usó blanco `#e9e5db` para el cuerpo. La altura del cuarto superior hasta los 32,8 m, el acceso de la 59B y la fachada a la 84 son estimaciones. La vista `esquina` encuadra el bloque con Turín y las dos cubiertas próximas.

**Turín.** El [marcador del edificio](https://www.google.com/maps/search/?api=1&query=Edificio%20Tur%C3%ADn%2C%20Barranquilla&query_place_id=ChIJ065BXgAt9I4Riiu74fWIiKg) de la calle 84 #59-43 cae a unos 3,3 m del centro dentro del polígono. Hay una discrepancia con el punto distrital próximo #59-41 y con [Aptología](https://www.aptologia.com/edificio/barranquilla/turin), que da el #59-53. Se conservó el número del marcador en la visita, pendiente de foto de la placa. En el remate posterior de ladrillo se distinguen dos salientes de diferente longitud separados por un entrante estrecho, como en la planta. Hay cuatro vanos superpuestos y parte de un costado con balcones claros. Se estiman cuatro niveles y un cuerpo adicional bajo en la cubierta. Falta contrastar el acceso hacia la 84.

**Bloque gris.** Tras los salientes de Turín se ven el paño lateral gris, una franja de huecos y el techo de la pieza situada hacia la 59. Se conserva el dato de cuatro pisos de la planta 592. El color, las puertas y el ritmo de ventanas hacia la carrera son interpretaciones. Queda sin resolver la planta contigua 591, que se solapa visualmente con Turín desde esta posición. No se le atribuye el mismo acabado.

## Cubiertas de la 59B y de la 59

**Cerca de los números 84-39 y 84-61 de la 59B.** Entre Playa Blanca y la cámara hay una primera azotea gris clara con fajas blancas y salidas. A continuación aparece la franja oscura junto al lindero y un ala blanca que gira en T. La planta dibuja ese giro. La imagen se corta en el borde inferior. El número de pisos de la primera casa sigue desconocido. La segunda tiene dos niveles en el inventario. Las vistas desde la calle recrean materiales y accesos probables.

**Patio cerca de la carrera 59 #84-42.** Entre el bloque gris y el extremo de la cancha se ve una estructura de color café grisáceo con remate claro alrededor del hueco oscuro. Se dibujó una pérgola estimada sobre el patio. El [lote doble lindero del #84-78](https://activosporcolombia.com/es/inmueble/23125/kr-59-84-78) tiene una referencia de frente de 40 m. Se conserva su destino propio, sin extender esta pieza sobre él. Queda pendiente verificar la división y el uso desde la calle.

**Terraza y palmas de la carrera 59.** En la acera opuesta a la cancha hay un gran paño de vidrio de tono verde azulado en dos franjas. La placa próxima es 84-115. Encima se distinguen el seto, el pabellón con cubierta crema y un punto fucsia que se interpreta como una sombrilla. La casa blanca siguiente, cerca del 84-133, tiene el cuerpo central adelantado, palmas junto al ingreso y espacio para vehículos a ambos lados. La forma de la planta orienta la reconstrucción de las partes ocultas. Se modelaron los dos frentes como destinos distintos. Las dimensiones de los perfiles, las puertas y el número total de pisos siguen sin contrastar.

**Patios cerca de la carrera 59 #84-178.** En el borde inferior derecho se identifican los quiebres de la planta, un marco en la cubierta y una saliente transversal, el toldo azul, las palmas y un tramo curvo de color celeste en el jardín. Solo una parte de la piscina cabe en la fotografía. Su contorno completo, la entrada, el ala cortada por el borde derecho y el piso alto se estiman. La fotografía no permite asegurar la forma actual de la huella 696668456, a la izquierda de este patio. Se mantiene sin intervención.

## Pruebas aisladas

Se ejecutaron el taller del juego, el terreno y Three.js en ambas calidades. Los nueve anclajes corresponden a una sola huella por destino. Los 23 rayos centrales alcanzaron el destino previsto en ambas calidades. Se compararon también con los volúmenes aproximados del inventario vecino. Las cámaras iniciales se situaron a menos de un centímetro de sus ejes viales. No se encontraron vértices de instancias en las huellas vecinas. El margen mínimo muestreado al borde de la vía fue de 1,89 m.

| Destino | Instancias a media distancia | Instancias de cerca | Cámaras |
| --- | --- | --- | --- |
| Playa Blanca | 377 | 805 | 4 |
| Turín | 151 | 273 | 3 |
| Bloque gris | 100 | 225 | 2 |
| Azotea del 39 | 40 | 83 | 2 |
| Cubierta en T | 65 | 129 | 2 |
| Patio central | 49 | 105 | 2 |
| Terraza ajardinada | 114 | 208 | 3 |
| Casa entre palmas | 44 | 93 | 2 |
| Patios y piscina | 121 | 208 | 3 |

Se revisaron las siluetas con una previsualización por profundidad y vegetación simplificada. La iluminación, el tráfico y las vistas del conjunto en el navegador quedan para la integración.

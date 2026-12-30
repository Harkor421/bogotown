# Casas de la carrera 64C frente a Villa Tívoli

Las dos vistas de noviembre de 2019 permiten reconocer el orden de las cubiertas frente a las canchas en Altos de Riomar. La identificación es **parcial**. Faltan una foto frontal reciente, los límites de las parcelas y la comprobación de las dos porterías. Los nombres del juego describen la vista. La numeración sirve para orientar la búsqueda, sin adjudicar direcciones a una vivienda.

## Qué se ve

| Fuente | Lectura de la imagen |
| --- | --- |
| [El Heraldo, 9 de noviembre](https://www.elheraldo.co/barranquilla/2019/11/09/parque-villa-tivoli-abre-sus-puertas-para-residentes-en-riomar-679173/) · [Villa Tívoli 1](https://www.elheraldo.co/resizer/v2/IZ3IZZRRMNBT7COW45X6B6WU2I.jpg?auth=09a17c69ece75d4ab1e8de2fa36e1d5f86115f77b4a2c6f2fc182c5c85b9cc25&height=675&quality=70&smart=true&width=1200) | A la izquierda de la cancha de tenis aparecen un cuerpo de ladrillo, un claro, las cubiertas oscuras de la fila crema, un paño salmón y la esquina de ladrillo junto a la 96. Se aprecia el cambio de altura entre las casas y el cuerpo salmón. |
| [Emisora Atlántico](https://emisoraatlantico.com.co/local/fue-inaugurado-nuevo-complejo-deportivo-de-villa-tivoli/) · [Segunda vista del parque](https://media.emisoraatlantico.com.co/2019/11/IMG_20191111_223759-1024x575.jpg) | El ángulo más próximo a la cancha azul muestra el cerramiento claro, el tramo negro, los remates escalonados, los equipos exteriores, las bandas y parches claros sobre la cubierta gris y los vuelos de distinto color. El volumen siguiente tiene huecos pequeños, remate de coronación claro y un elemento cilíndrico, interpretado como depósito. |
| [Bambú 94 en la misma acera](rioFachadas.md) · [Resolución 0095, artículo primero](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2023/05/res-0095-2020.pdf#page=3) | La carrera 64C #94-227 sirve de referencia cerca de la calle 96. Se conserva intacta su huella `674110711` y su modelo. |

Las dos imágenes muestran el mismo entorno durante la inauguración. Pueden proceder del mismo vuelo. Se usaron como referencia visual y no se distribuyen en el juego.

## Correspondencia probable

| Destino | Huella de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) | Centro en el juego | Altura visual |
| --- | --- | --- | --- |
| `riomar-tivoli-hilera` | [`osm_-9009_674274814`](https://www.openstreetmap.org/way/674274814) | 11.018899, −74.819622 | Dos pisos estimados. Frente de 6,342 m en crema `#e4ce9d` y marfil. |
| `riomar-tivoli-salmon` | [`osm_-9009_674274815`](https://www.openstreetmap.org/way/674274815) | 11.019003, −74.819905 | Tres pisos estimados. Cuerpo de 9,390 m en `#d87962`. Remate central de 10,55 m. |

Las plantas de 4,9 × 4,1 m y 3,3 × 4,4 m están en el borde hacia la carrera. Su tamaño es compatible con casetas. Se preservaron como puntos de referencia para dos accesos posibles, sin tratarlas como planos completos de los edificios. En el callejero del juego las placas 94-147 y 94-163 quedan a ambos lados de la primera. Las placas 94-179 y 94-197 flanquean la segunda. No se ha comprobado la titularidad ni el número de casas.

Para contrastar los dos encuadres se usó un eje con origen (−2175,4, −2102) en el segundo acceso, giro de 2,771 radianes y sentido positivo hacia la calle 96. Las referencias fueron el cruce con la 96, la 64C, las esquinas de las canchas y la línea de cubiertas. El primer acceso cae en −33,0 m y Bambú en +31,6 m. La proyección aproximada de los extremos visibles de la fila clara da unos −51 a −14 m. El paño salmón aparece a continuación, a partir de unos −9 m. La incertidumbre es de varios metros y aumenta lejos de la cancha. Los extremos finales se ajustaron a los huecos disponibles.

El modelo de la hilera agrupa cuatro tramos en dos pares con una caseta en el centro. El modelo salmón interpreta el retranqueo de la parte superior. Las ventanas bajas, las entradas, la profundidad de las cubiertas, las alturas y la vegetación se estimaron. No se dibujaron interiores. El edificio de ladrillo del primer plano no tiene una correspondencia suficientemente clara con la huella `674098231`. Queda sin cambios.

## Colisiones y revisión

Cada destino se consulta a pie de calle, desde el parque y por encima de las cubiertas. La geometría nueva conserva los dos puntos cartográficos en `ocultar`. Los diez polígonos de `solidos` incluyen los cuerpos que faltaban en el mapa, la primera caseta y los dos cerramientos. Los límites verticales de las rejas se separan de los edificios mediante `altosSolidos`. Se mantiene libre la carrera 64C y el juego no presupone una calle interior entre las casas.

En pruebas aisladas con Three, relieve, aleros y taller urbano se comprobó lo siguiente.

- La hilera produjo 187 instancias intermedias y 616 cercanas. El frente salmón produjo 157 y 352.
- Se comprobaron las matrices y colores, los seis rayos centrales de las cámaras y los dos niveles de detalle. Cada centro cartográfico corresponde a una sola huella. Se inspeccionaron las vistas con rasterización local de las mallas.
- Ninguno de los 6.080 puntos de los bordes de colisión cayó en otra planta. Se probaron 1.301 puntos a lo largo de la vía con radio de 3,20 m y otros tantos a cada lado en franjas a 4,87 m del eje con radio de 0,52 m.
- Los vértices de las instancias de construcción dejan como mínimo 2,07 y 3,13 m hasta el borde de la calzada, respectivamente. No invaden las demás plantas del inventario próximo. Falta la comprobación integrada con el resto de la escena.

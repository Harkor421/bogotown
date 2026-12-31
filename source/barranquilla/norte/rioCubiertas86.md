# Riomar · cubiertas y patios de la manzana entre las carreras 57 y 58

Doce plantas se suman en `rioCubiertas86.js`. Se revisó también el lateral y el remate de la casa de la 58 cerca del 85-197 en [rioEsquina58](rioEsquina58.md). Se mantienen las plantas de © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright). Las placas cercanas se tomaron de [Catastro de Barranquilla, capa 105](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105), en las coordenadas del juego. Una referencia de numeración no demuestra que los inmuebles contiguos compartan entrada, ni que hoy tengan el mismo uso.

## Evidencia fotográfica

Se contrastaron las cuatro tomas de la [galería de Arte 57 de DDES](https://ddes.co/proyecto-arte57/). La toma [1](https://ddes.co/fotos/arte57-dron1.jpg) es la frontal. Desde las tomas [2](https://ddes.co/fotos/arte57-dron2.jpg), [3](https://ddes.co/fotos/arte57-dron3.jpg) y [4](https://ddes.co/fotos/arte57-dron4.jpg) se descubre progresivamente el costado hacia la calle 86. Las imágenes se consultan en origen. No se incorporan al paquete.

### El cuerpo de teja de la carrera 58

En las fotos 2 y 3 se distingue el quiebro de un paño rojizo con una ranura horizontal. Sobre él se cruzan faldones de teja con un borde estrecho claro. El conjunto se sitúa detrás de las casas del jardín y la franja oscura y junto a la [azotea de las franjas celestes](rioNati.md). Se eligió 675452130 porque el saliente del fondo y el quiebro de la izquierda se mantienen a la vista en distintas posiciones del dron. El color de las puertas, el frente hacia la 58 y las proporciones de las tejas son supuestos del modelo.

Para comprobar el orden se usó una aproximación de cámara a partir de las aristas del [edificio de referencia](rioArte57.md), del frente de la [casa del arco](rioCasas57.md) y de la alineación hacia la 86. El marco plano tiene origen en (−1760,3, −1181,4). Los ejes se expresan como (0,7938, 0,6083) y (−0,6083, 0,7938). La focal usada es 670 píxeles a 1000 × 563. Se comparó el vértice de cubierta situado en (−1765,7, −1242,6) a seis metros sobre el plano local. La [prueba](prueba_cubiertas86.mjs) conserva los parámetros de cada cámara.

| Toma | Borde visible aproximado (px) | Proyección (px) |
| --- | --- | --- |
| 2 | 146, 284 | 141, 275 |
| 3 | 198, 241 | 197, 239 |
| 4 | 278, 221 | 283, 218 |

El control de ese vértice difiere menos de 12 píxeles. Los desajustes en el resto de la imagen alcanzan varias decenas de píxeles, sobre todo donde se solapan dos cubiertas y en los extremos del edificio principal. Es un ajuste visual local y no una medición del solar. La teja de la franja superior llega a solaparse con 674912670, que queda a nivel de sector.

### El frente de paneles en la 57 y la franja baja

En el extremo izquierdo de la toma 4, tras la [casa de la franja oscura](rioNati.md), hay una casa crema con un vidrio que dobla en la esquina, dos grupos de rectángulos azul grisáceos, un remate central y una marquesina lateral. La toma 3 aún muestra el extremo de la hilera de vidrio y la cubierta. 712389544 es la siguiente pieza de fondo completo. La esquina que asoma desde el dron se proyecta cerca de x = 44 en la toma 4, y sale por el borde izquierdo en la 3. El ojo a nivel de calle se desplazó al lateral para que el cuerpo bajo permita ver la ventana. Se interpreta el patrón de la azotea como paneles, sin atribuirles una instalación o potencia concreta.

Por delante se ve una franja de vegetación fucsia sobre un plano blanco más bajo. En la planta aparece 675452135, situada entre el eje de la carrera 57 y la 544, con 18,3 m de frente y 6,6 de fondo. La placa cercana 85-158 se proyecta sobre ambas. La ubicación de la trinitaria en el cuerpo bajo es probable, sin foto de su acceso. Siguen separados en la escena.

### Tejado blanco y otras casas en segundo plano

En la toma 4 el paño blanco de alero largo y las palmeras se distinguen detrás del árbol, sobre x = 230. En la 3 se ven en torno a x = 110, y en la 2, hacia x = 50. Los centros proyectados de 674912671 rondan (223,193), (109,210) y (48,250), respectivamente. Se cruzó además la visibilidad de las superficies. El paño superior encaja con la 671 y en la franja inferior aparecen la 669 y la copa intermedia. La galería y el número de huecos se aproximan en el [modelo de la crujía larga](rioEsquina58.md). La vista desde la calle y la ubicación exacta de las dos palmeras quedan pendientes.

El [balcón de la casa de las aletas, foto 27 del MLS 2068](https://images.realtyserver.com/photo_server.php?board=barranquilla&btnSubmit=GetPhoto&failover=portal_Blank.gif&name=00000814.L27&thumbnail=) muestra un cuerpo cálido bajo y otro más alto al fondo. No se logró separar por paralaje el frente largo de la 85-227 y los volúmenes posteriores a partir de esa sola vista de 160 × 120 píxeles. Se usa como referencia del sector. La altura del edificio de fondo no se traslada a ninguna planta.

## Registro de las nuevas piezas

Las indicaciones de «dos pisos» o «un piso» corresponden al conteo en los datos del juego. Cuando faltan niveles se conserva el alto genérico y se deja el conteo a cero.

| Visita | Planta | Ubicación | Evidencia y reservas |
| --- | --- | --- | --- |
| `riomar-58-133` | [675452130](https://www.openstreetmap.org/way/675452130) | Carrera 58, 85-133 se proyecta a 8,4 m en un frente de 12,1 | Detalle probable del fondo según las tomas 2, 3 y 4. Altura estimada |
| `riomar-57-paneles` | [712389544](https://www.openstreetmap.org/way/712389544) | Carrera 57, 85-158 se proyecta a 5,5 de 15,5 m | Detalle de segunda planta y cubierta desde las tomas 4 y 3. El bajo queda detrás de otra construcción |
| `riomar-57-trinitaria` | [675452135](https://www.openstreetmap.org/way/675452135) | Carrera 57, 85-158 se proyecta a 8,7 de 18,3 m | Asociación indirecta con la franja baja de la toma 4. Portón y altura estimados |
| `riomar-58-227` | [674912672](https://www.openstreetmap.org/way/674912672) | Carrera 58, punto 85-227 dentro del brazo hacia la 86 | Sector. La [dirección comercial](https://asertium.com/en/contact/) y un [segundo directorio](https://www.lasempresas.com.co/barranquilla/inversiones-oslon-y-cia-sa/) respaldan la dirección de un inmueble con unidades. Se conserva el alto estimado de 8 m. Nombre y número de pisos sin verificar |
| `riomar-86-57-32` | [674912665](https://www.openstreetmap.org/way/674912665) | Calle 86, 57-32 a 11,2 de 17,1 m, alineada con el entrante | Planta. [Dirección en directorio](https://www.dnb.com/business-directory/company-profiles/suapi-inversiones-s-a-s.304755be32c5cf1ec4ec0b284eec93be), dos pisos. Umbral sin foto |
| `riomar-57-232` | [674912666](https://www.openstreetmap.org/way/674912666) | Carrera 57, 85-232 frente al ala saliente | Planta. Dos pisos en la esquina próxima a la 86. No se asigna el tejado naranja |
| `riomar-57-200` | [674912667](https://www.openstreetmap.org/way/674912667) | Carrera 57, 85-200 a 5,4 de 8,1 m | Sector. Parte de la cumbrera de la toma 4 cae sobre esta pieza. No se distingue el límite con otras cubiertas |
| `riomar-57-ala-178` | [674912668](https://www.openstreetmap.org/way/674912668) | Carrera 57, ala en L detrás del 85-178 | Planta. Un piso. El centro (−1800,8, −1251,2) no está en la parte maciza. El punto de ocultación y la mira se fijan en (−1802,92, −1253,39) |
| `riomar-57-bajo-178` | [675452134](https://www.openstreetmap.org/way/675452134) | Carrera 57, 85-178 a 0,6 m del extremo | Planta. Un piso. No se presume que comparta entrada con el ala vecina |
| `riomar-57-fondo-138` | [675452132](https://www.openstreetmap.org/way/675452132) | Pieza de 4,6 × 5,7 m en el patio detrás de la 133 | Planta. No se abre una vía hacia la calle ni se asigna un uso |
| `riomar-58-181` | [674912669](https://www.openstreetmap.org/way/674912669) | Carrera 58, 85-181 proyectado sobre la parte retirada | Sector, tomas 2 a 4. Dos pisos. Se solapa con el alero de la casa 671 |
| `riomar-58-169` | [674912670](https://www.openstreetmap.org/way/674912670) | Carrera 58, salto de 1,1 m cerca de 85-169 | Sector, tomas 2 y 3. El extremo de los tejados se confunde con la 130. Altura estimada |

## Prueba reproducible

Desde la raíz ejecutar `node source/barranquilla/norte/prueba_cubiertas86.mjs` y `node source/barranquilla/norte/prueba_esquina58.mjs`. Las vistas `vuelo` acercan el ojo sobre el eje de las tomas originales sin intentar replicar toda la foto. El primer ensayo verifica el ajuste de la teja, el anclaje interior de la planta en L, las coordenadas de las mallas y los 29 encuadres de las doce incorporaciones y la 671. En V8 con Three y el relieve distribuido dio 1155 instancias en el nivel medio y 2633 en el cercano. Se comprobó además que ninguna pieza nueva introdujera vértices sobre otra huella y que el margen al borde de vía fuese de al menos 2,43 m.

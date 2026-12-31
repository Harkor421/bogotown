# Villa Castelo, el costado de la carrera 51B

En la [galería de obra de Castellana 51](https://www.constructorabolivar.com/avance-de-obra/barranquilla/castellana-51) se distinguen dos testeros de Villa Castelo a ambos lados de la piscina común. Los dos ya estaban construidos. La promoción del primer plano está al otro lado de la vía. [La ficha de los conjuntos](villasPatios.md) documenta el predio de la carrera 50 #107-40.

## Qué se alcanza a distinguir

La [foto de mayo](https://cbolivarstoragedev.blob.core.windows.net/fileslive-2023-20-11/imagenes/proyectos/avance-obra/avance-de-obra-mayo-castellan-51-3.webp) mide 1000 × 667. Las coordenadas en píxeles parten de la esquina superior izquierda. La [toma de abril](https://cbolivarstorageprod.blob.core.windows.net/files-v2/2026-05/CASTELLANA%2051%202.webp) permite comprobar el extremo en una segunda perspectiva de 512 × 341.

| Zona | Punto de referencia en mayo | Qué se representa |
| --- | --- | --- |
| [676311634](https://www.openstreetmap.org/way/676311634), lado del hotel | Arriba a la izquierda, ventana corta (460, 90) y franja vertical (470, 92). El anexo con palmas queda por delante. | Se conservan las dos aberturas que ya mostraba `vista=anexo` y la hilera con paneles. |
| [624138788](https://www.openstreetmap.org/way/624138788), piscina | El agua se ve entre las dos hileras hacia (474, 128). | Se mantiene el vaso común y su borde. La piscina particular del anuncio de VG sigue sin localizar. |
| [624138781](https://www.openstreetmap.org/way/624138781), extremo sur de la otra hilera | Abajo a la derecha, paño oscuro grande (543, 137), hueco pequeño (555, 140), faja clara (543, 143), abertura a media altura (543, 146). Hay sombra entre apoyos en la planta baja. | Se retranquea la pared inferior y se añaden los pilares, el paño retrasado, los vidrios y el antepecho. En abril reaparece la misma mancha central hacia (281, 87) en un muro de apenas 20 píxeles. El orden y el contraste de los huecos tienen respaldo visual. Las divisiones, los materiales, el fondo y el número de apoyos son estimaciones. |
| [676311642](https://www.openstreetmap.org/way/676311642), [676311643](https://www.openstreetmap.org/way/676311643), [676311644](https://www.openstreetmap.org/way/676311644) y 624138781 | El faldón corre del testero hacia el quiebre bajo las placas oscuras de la hilera vecina, entre x ≈ 525 y 604. En abril, entre x ≈ 273 y 308. | Las cuatro plantas contiguas tienen 7,2 m de frente y 14,3 de fondo. Un mismo techo de teja anaranjada de 29,46 × 15,03 m, incluida la salida de los aleros, sustituye los cuatro tejados separados. Se estima una cumbrera a 11,105 m sobre el terreno central. En las tres intermedias solo se identifica la cubierta del grupo. |
| [676311635](https://www.openstreetmap.org/way/676311635) | Tramo de transición entre la hilera de arcos y la hilera anterior, hacia (593, 100). Cambian la dirección del faldón y el tono de la teja junto al conjunto de paneles. | El tejado sigue los dos faldones de la pieza vecina, 676311636, con remate a 7,998 m. La partición individual se estima por los contornos. Se conserva la asignación aproximada de los paneles de la 636. |

Las plantas y los niveles se conservan. El testero nuevo da a la 51B, lejos de la portería de la 50. La muestra de la pared y sus salientes deja más de 11 m hasta la calzada más próxima según los anchos del juego. La foto no permite identificar la entrada de cada casa, los números privados ni un rótulo del conjunto. Los colores del lado de acceso siguen siendo interpretaciones.

## Comprobación en el juego

Con `?idioma=es&lugar=villa-castelo&vista=testero-51b` el ojo se acerca al testero en la dirección oblicua de mayo. Para encuadrarlo se acortó la distancia y se apuntó al centro de la pared. Las cámaras de validación reproducen en cambio el encuadre amplio de cada foto.

- En mayo se usa la cámara anterior de piscinas y cubiertas, en −4158,617 / 148,082 / −1852,201, con focal de 739,266 px. Para los tres huecos, la faja horizontal, los extremos del alero y dos apoyos, el error cuadrático medio de la distancia es de 4,93 px.
- Para abril se estimó otra cámara con los cambios de hilera, los paneles y los dos vasos de Santoral. En −4188,968 / 176,477 / −1938,531 y con focal de 498,929 px, el error para las dos esquinas, el hueco central y un apoyo es de 3,89 px. El error y el tamaño de la imagen limitan el alcance a reconocer el extremo y la cubierta.
- La [prueba del testero](prueba_villaCastelo51B.mjs) comprueba la continuidad del techo, las vistas a 390 × 844 y 16∶9, y los rayos hacia los tres vidrios y el antepecho. El rayo central llega al vidrio inferior a 23,38 m en detalle. La comprobación de oclusiones incluye las mallas de Villa Castelo sin los elementos que carga el resto del barrio.
- La [prueba de patios](prueba_villas_patios.mjs) comprueba el resto de las cámaras asociadas al agua, las placas y los rótulos. Pasan ambos niveles de detalle, con 612 y 1628 instancias en Castelo.

Las referencias visuales son externas. Las paredes, aberturas y cubiertas usan geometría del juego. Contornos © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright).

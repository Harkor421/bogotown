# La manzana de la 52B entre calles 92 y 94

Las nueve fichas se clasifican en nivel **planta**. La forma, la posición y los dos niveles proceden de la cartografía del juego basada en [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). Se mantienen 6,24 m de altura, con 3,12 m por nivel. No se han identificado fotografías de fachada por cuerpo. Los marcos, huecos, tonos, viseras y jardineras son provisionales. Quedan pendientes de verificar la numeración exacta, las puertas y los deslindes internos.

## Desde la carrera 52B

| Huella | Destino | Planta baja | Geometría y ubicación |
|---|---|---|---|
| [674225255](https://www.openstreetmap.org/way/674225255) | `riomar-52b-entre-muros` | 217,08 m² | Frente de 12,86 m a unos 5,49 m del borde vial. |
| [674225254](https://www.openstreetmap.org/way/674225254) | `riomar-52b-92-52` | 206,40 m² | Placa 92-52 próxima y dos quiebres en el perímetro. El archivo de retranqueos no proporciona un anillo alto distinto. |
| [674225257](https://www.openstreetmap.org/way/674225257) | `riomar-52b-92-68` | 233,97 m² | Cerca del 92-68. El tramo de 9,10 m se adelanta unos 2,7 m respecto al otro. Se deja libre el retiro corto. |
| [674225216](https://www.openstreetmap.org/way/674225216) | `riomar-52b-92-100` | 205,27 m² | Próxima al 92-100. Frente de 10,94 m y retiro de 6,32 m. |
| [683405104](https://www.openstreetmap.org/way/683405104) | `riomar-52b-esquina-94` | 343,94 m² | Base de catorce lados. El piso alto ocupa 205,965 m² en un contorno de diecinueve esquinas. |

La [vista de la esquina](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-52b-esquina-94&vista=escalon) deja ver cómo se escalona la planta alta con el chaflán de la calle 94. La referencia del 92-124 queda hacia la 52B. Del otro lado, la placa de calle 94 #52B-34 queda junto al ala de un solo piso. La dirección figura en la [galería de Feet Center](https://podologosfeetcenter.com/galeria/), el [directorio de VitalPie](https://loqal.com.co/profesional/vitalpie-podologia-barranquilla-39180) y un [registro anterior de Cortinas y Más](https://vymaps.com/CO/Cortinas-y-M-s-20131/). No se identifica el acceso o la vigencia de cada establecimiento. El modelo queda sin rótulo.

## Hacia la calle 92

| Huella | Destino | Área | Orientación de la cámara de calle |
|---|---|---|---|
| [674225246](https://www.openstreetmap.org/way/674225246) | `riomar-92-fondo-52b` | 79,525 m² | Desde la 92, a la altura del 52B-17. |
| [674225242](https://www.openstreetmap.org/way/674225242) | `riomar-92-patio-corto` | 77 m² | Desde la 52B al lado corto de 6,08 m. |
| [674225247](https://www.openstreetmap.org/way/674225247) | `riomar-92-patio-medio` | 99,355 m² | Desde la 52B por la separación estrecha al costado de la 246. |
| [674225245](https://www.openstreetmap.org/way/674225245) | `riomar-92-fondo-52c` | 68,755 m² | Desde la 52C hacia el lado de 5,73 m. |

La [perspectiva entre los cuerpos](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-92-patio-medio&vista=patio) observa la 247 y la 242 desde la zona libre. La separación entre ambas baja de un metro. Se omiten las ventanas enfrentadas en las dos aristas más cercanas. Las huellas 241 y 244 interpuestas hacia la calle 92 quedan fuera de estos cambios. Las placas 52B-33 y 52B-45 pueden corresponder a las piezas delanteras. No se asignan a las casas de fondo ni se presume un conjunto común.

La [galería del Hotel Viva](https://cl.theinformationspot.com/c/barranquilla/hotel/hotel-viva-barranquilla) muestra el otro costado. La [foto de Petrus Royale](https://www.redprensa.com/judiciales/detectan-fraude-electrico-en-edif-petrus-royale) no permite leer los frentes de esta manzana. El [anuncio de un apartamento cercano a la 52C](https://imnobi.com/propiedades/venta/apartamento/barranquilla/apartamento-2-habitaciones-altos-de-riomar-barranquilla-f19d1b10) muestra ladrillo y arcos verdes en un edificio de varios pisos sin correspondencia inequívoca con las plantas de esta cuadra. Se descartan esas imágenes para las fachadas.

## Prueba

`node source/barranquilla/norte/rioPatios52.mjs` recorre las cuatro celdas de dibujo en ambas calidades. Comprueba las nueve áreas mediante las caras trianguladas, la superficie y cota del piso superior retranqueado, el número de instancias y la dirección de las veinte vistas.

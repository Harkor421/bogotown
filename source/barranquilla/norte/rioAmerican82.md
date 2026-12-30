# Hotel American Golf, calle 82 entre carreras 58 y 59

El [modelo](../../../dist/barranquilla/rioAmerican82.js) mueve el vitral a la porción adelantada de la planta que da a la calle 82. La [vista de calle](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-american-golf) conserva su enlace. La [foto oficial](https://www.hotelamericangolf.com/templates/cadenas/smartnew/images/fotos_hotels/SYN1379/photos/slide.jpg) permite distinguir el mosaico del centro de eventos a la izquierda, el edificio de cuatro niveles y el comienzo del ala baja a la derecha.

## Identificación y huellas

La [web del hotel](https://www.hotelamericangolf.com/) da la dirección calle 82 #58-41. En la [nomenclatura distrital](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105) esa placa de calle se proyecta sobre (−1244,6 / −1089,0). Se empleó el origen (−1265,9 / −1089,8) y un giro de 1,24 radianes. El eje u avanza por la calle 82 hacia la carrera 59 y v apunta hacia la acera. El punto de nomenclatura queda en u = 6,16 m y v = 20,40 m, frente al tramo que sobresale unos 5,4 m.

| Planta del juego | Tramo en u | Rasgo contrastado | Resolución del modelo |
|---|---|---|---|
| [697242600](https://www.openstreetmap.org/way/697242600) desde la carrera 58 | −23,03 a 0,09 m | Retiro y muro de cuadros de colores | Salones, ventanales y pilares torneados |
| [697242600](https://www.openstreetmap.org/way/697242600) junto a la placa | 0,14 a 23,06 m | Avance hasta v = 18,56 m | Cuatro niveles, 13,96 m al remate del cuerpo, 15,91 m hasta la cubierta más alta |
| [562640475](https://www.openstreetmap.org/way/562640475) hacia la carrera 59 | 23,11 a 42,15 m | Ala retirada de dos niveles en la [toma nocturna](https://z.cdrst.com/foto/hotel-sf/1445c720/granderesp/foto-hotel-1445bc76.jpg) | Altura de inventario de 6,24 m en su centro (−1257,8 / −1121,4), unos 1,19 m más bajo que el origen |

El centro del ala baja queda unos 26 m más cerca de la carrera 59 que el punto de la placa a lo largo del eje de la calle. Allí se veía antes el vitral. La continuidad del alero y el cambio de altura de la foto nocturna permiten colocar ambas partes sin superponer dos hoteles. La relación visual entre volúmenes no acredita la propiedad o la administración de la totalidad del ala.

Plantas de © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Las fotos son referencias externas de la [galería oficial](https://www.hotelamericangolf.com/galeria.html) y de [Central de Reservas](https://www.centraldereservas.com/hoteles/colombia/atlantico/barranquilla/hotel-american-golf). El juego genera los paños de color, el dibujo del vitral, los letreros y el revestimiento de la piscina localmente.

## Vistas comparables y límites

- [Fachada](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-american-golf&vista=fachada). Se alternan una franja de ventana y cuatro de balcones, con balaústres blancos, voladizos oscuros, el arco con el golfista y las V que sostienen la cubierta. La [toma oblicua](https://y.cdrst.com/foto/hotel-sf/1445c756/granderesp/foto-hotel-1445bcac.jpg) ayuda a estimar el vuelo de los balcones. El dibujo es una interpretación.
- [Entrada](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-american-golf&vista=entrada). La marquesina curvada, las gradas y la jardinera con mástiles siguen la foto de día. Se acortó el avance sobre el andén para ajustarlo al ancho de la calle digital.
- [Recepción](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-american-golf&vista=recepcion). Se ven los listones y la iluminación en la [foto del mostrador](https://synergy.booking-channel.com/api/hotels/1379/medias/360), la [lámpara y el motivo octogonal del piso](https://synergy.booking-channel.com/api/hotels/1379/medias/369), los [sillones y el ascensor](https://synergy.booking-channel.com/api/hotels/1379/medias/377) y la [escalera con alfombra roja y pasamanos](https://x.cdrst.com/foto/hotel-sf/1445c74f/granderesp/foto-hotel-1445bca5.jpg).
- [Centro de eventos](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-american-golf&vista=eventos). La [vista hacia la calle](https://synergy.booking-channel.com/api/hotels/1379/medias/366) guía las cinco columnas torneadas, sus bases, los aros del techo, la ventana circular y el adorno dorado. Las separaciones entre las columnas se estiman por perspectiva.
- [Patio](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-american-golf&vista=piscina). Se modelaron el [extremo curvo del vaso y los balcones](https://synergy.booking-channel.com/api/hotels/1379/medias/376) y la [cascada con las tumbonas](https://synergy.booking-channel.com/api/hotels/1379/medias/373). La ubicación dentro de la zona posterior, la profundidad del patio y su conexión con el vestíbulo son aproximaciones.
- [Ala baja](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-american-golf&vista=ala). La toma nocturna confirma únicamente los primeros vanos y las dos alturas. La repetición hacia la esquina, el lateral y el fondo quedan por contrastar.

Las dos plantas tienen **cobertura parcial**. Las fotos corresponden a momentos diferentes. Se priorizó el aspecto diurno con el mural en color y el rótulo sobre el arco. Los interiores son encuadres fijos. Faltan planos de distribución y medidas comprobadas de alturas, accesos, paredes laterales y cubierta.

## Prueba aislada

En Three.js con la cota del terreno distribuido se generan 830 instancias a media distancia y 1625 de cerca. Se comprobó el frente y el centro visible del rótulo. Los siete rayos centrales alcanzan el modelo antes de las plantas vecinas en ambos niveles de detalle. Entre las instancias revisadas, ningún vértice cae dentro de otra planta y el más cercano al límite de la calzada queda a 0,67 m. Este control geométrico no equivale a una visita sobre el terreno.

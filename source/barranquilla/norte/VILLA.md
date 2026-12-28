# Villa Santos desde la calle 106

Cuatro puntos de llegada recorren el frente de la calle 106 entre la carrera 50 y la 51B, con una vista desde la calle 107. Las coordenadas son metros en la proyección local del juego. Los cuatro puntos y los cinco anclajes de las construcciones sustituidas se comprobaron contra los polígonos del POT en `barrios.bin`.

| Entrada después de `?idioma=es&lugar=` | Vista pública X, Z | Construcciones de referencia |
|---|---|---|
| `gran-boulevard` | −3948,08 / −1540,22 | Centro comercial 483867057, esquina de la calle 106 con carrera 51B |
| `ghl-barranquilla` | −3988,94 / −1453,35 | GHL Hotel Barranquilla 483867056, calle 106 #50-11 |
| `ghl-collection` | −4025,52 / −1532,92 | GHL Collection Barranquilla 670036435, calle 107 #50-69 |
| `aqualina-plaza` | −3901,59 / −1560,14 | Plaza 1002707829, cuerpos 676311619 y 676311618, con supermercado 670036434 contiguo |

## Referencias visibles

**Gran Boulevard.** El [frente fotografiado por Templado](https://www.templadosa.com/portfolio_item/centro-comercial-gran-boulevard/) permite reconocer el chaflán blanco con letras oscuras, la hilera de cuatro maceteros amarillos y las ventanas sobre la entrada del banco. Las fotografías de Metroárea muestran la [relación con ambas torres](https://www.metroarea.com.co/img/parques/GRAN-BOULEVARD/GRAN-BOULEVARD-3.jpg) y el [cuerpo escalonado de esquina](https://www.metroarea.com.co/img/parques/GRAN-BOULEVARD/GRAN-BOULEVARD-2.jpg). La [vista del acceso central](https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/5a/65/23/getlstd-property-photo.jpg?h=1200&s=1&w=1200) orienta el dintel alto, la franja horizontal de vidrio y los dos paños oscuros. El nombre de la esquina se dibuja en relieve con trazos propios. Los locales visibles en fotografías de distintas fechas pueden haber cambiado.

**GHL Hotel Barranquilla.** Se conserva el nombre y la dirección que indica el [hotel](https://www.ghlgrandbarranquilla.com/contact). Su [vista general](https://res.cloudinary.com/logicaghl/image/upload/v1688588281/home_horizontal_h5_L_Hj_Z2_abbca7c999.jpg), el [ángulo de la esquina](https://images.trvl-media.com/lodging/3000000/2180000/2179400/2179360/d6cc42a6.jpg) y la [vista bajo el voladizo](https://www.ticati.com/img/hotel/12724515s.jpg) muestran el volumen blanco, la franja terracota, las ventanas estrechas, las palmas y el fuste metálico. Algunas fotos anteriores identifican el inmueble como Sonesta. La torre de la calle 107 es otro edificio.

**GHL Collection Barranquilla.** [ProBarranquilla](https://probarranquilla.org/ghl-collection/) sitúa el hotel en Villa Santos. La [vista de calle](https://www.cvent.com/venues/es-ES/barranquilla/hotel/hotel-ghl-collection-barranquilla/venue-82d4401d-a297-4b15-abce-6bda7ea86269) muestra la banda vertical de piedra y la ranura verde. La [entrada](https://eur3.otcdn.com/imglib/hotelphotos/7/8/387/hotel-ghl-collection-barranquilla-20240616205612000800.webp) y el [lateral](https://eur3.otcdn.com/imglib/hotelphotos/7/8/387/hotel-ghl-collection-barranquilla-20240616205557082400.webp) de la galería de Nautalia guían la marquesina blanca con línea ámbar y las dos series de ventanas separadas por un núcleo.

**Aqualina Plaza.** La [fotografía del frente en Finca Raíz](https://cdn2.infocasas.com.uy/repo/img/695bd92dd0874_infocdn__13621-1-1767120756jpg.jpg) muestra las dos plantas, la galería retranqueada con antepecho de vidrio y motos delante de los locales. La [vista de la intersección en El Heraldo](https://www.elheraldo.co/local/2018/04/03/chocan-seis-vehiculos-en-la-carrera-51b-con-calle-106/) permite contrastar el perfil del costado. Ara se identifica por el uso, el nombre y la planta cartográfica. Se aproximó el escaparate mediante los colores de la cadena por falta de una foto frontal verificable de esa sucursal.

## Registro y alcance

El eje de la fachada larga de Gran Boulevard sale de los vértices (−3999,4 / −1507) y (−3969,2 / −1569,2). El de Aqualina sigue (−3911,6 / −1555) y (−3926,9 / −1564,8). Se conserva la geometría de colisión base de las cinco construcciones mediante un punto interior por volumen. Para Gran Boulevard, registrado como comercio sin edificio activo, se añadió su anillo de trece vértices como colisión. Los datos de planta proceden de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright), bajo ODbL. La [descripción de las vías](../conjuntos/VIAS.md) documenta el recorte utilizado.

El dibujo 3D interpreta los contornos mediante prismas y paños orientados. Cada volumen comparte la cota de su acceso. Los elementos del antejardín consultan el terreno para ajustar sus apoyos. Los detalles de cubierta, alturas de los pisos, parte de las fachadas laterales y posteriores, distribución de vitrinas y número de espacios de estacionamiento son aproximaciones visuales. Las personas, la ubicación de vehículos, las luces y varias plantas son ilustrativas. Los objetos decorativos pequeños carecen de colisión independiente. Las fotos se usaron como referencia, sin incorporarlas a la distribución. El trabajo cubre el exterior.

## Prueba

Desde la raíz del proyecto con Node 20 o posterior se ejecuta la comprobación de barrio, accesos, anclajes, colisión del nuevo volumen e instancias de Three.js.

```sh
node source/barranquilla/norte/prueba_villa.mjs
```

Se comprueban las cuatro llegadas con radio de 70 cm en las plantas de edificios y cercanía a la red en un radio de 7 m. Los dos niveles de detalle se generan en las celdas (−16, −7) y (−16, −6). El lienzo de texto simulado permite verificar geometría en Node y deja por comprobar la lectura de rótulos, el tráfico y la integración visual en el navegador.

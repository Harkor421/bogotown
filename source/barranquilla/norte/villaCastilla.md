# Castilla Vieja y calle 98B · Villa Santos

**Nivel de evidencia de las once piezas nuevas: planta.** Falta una foto atribuible a cada fachada y a las cubiertas. Los dos destinos de `dist/barranquilla/villaCastilla.js` muestran volúmenes provisionales. Las doce [viviendas ya modeladas](castillaVieja.md) conservan por separado su referencia de sector y el punto de llegada por la carrera 51.

## Qué se pudo localizar

El [recinto 686352095](https://www.openstreetmap.org/way/686352095) de OpenStreetMap ocupa la manzana entre calles 98 y 98B y carreras 50 y 51. Se usaron los contornos que distribuye el juego, © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). El nombre del recinto no identifica por sí solo la propiedad horizontal de cada construcción.

| Huella OSM | Destino | Observación |
| --- | --- | --- |
| [751607584](https://www.openstreetmap.org/way/751607584) | `villa-98b-bloques` | Ala en L hacia la 50, con un entrante y un saliente estrecho frente al patio. |
| [751607591](https://www.openstreetmap.org/way/751607591) | `villa-98b-bloques` | Ala en L hacia la 51, de brazo más corto y testa escalonada. |
| [751607569](https://www.openstreetmap.org/way/751607569), [751607567](https://www.openstreetmap.org/way/751607567), [751607570](https://www.openstreetmap.org/way/751607570), [751607571](https://www.openstreetmap.org/way/751607571), [751607572](https://www.openstreetmap.org/way/751607572), [751607573](https://www.openstreetmap.org/way/751607573), [751607574](https://www.openstreetmap.org/way/751607574), [751607575](https://www.openstreetmap.org/way/751607575), [751607576](https://www.openstreetmap.org/way/751607576) | `villa-castilla-cubiertas` | Nueve piezas en orden desde la calle 98B hacia la 98. Las dos de mayor ancho tienen un apoyo central estimado. |
| [751607553](https://www.openstreetmap.org/way/751607553) | Generador de la ciudad | Volumen entre las dos alas. Uso por confirmar. |
| [751607590](https://www.openstreetmap.org/way/751607590) | Generador de la ciudad | Pieza al extremo de la hilera hacia la 51, con altura por confirmar. |

Las once piezas nuevas más las doce casas suman 23 de las 25 huellas del contorno con geometría específica. Las 25 siguen pendientes de contraste fotográfico individual. [751607568](https://www.openstreetmap.org/way/751607568) está fuera del perímetro, entre la hilera corta y la carrera 50. Se conserva intacta.

## Qué sustenta la interpretación

[ValorTotal para calle 98B #50-48](https://valortotal.com.co/edificio/barranquilla/calle-98b-50-48) indica dos bloques, cuatro pisos y 24 apartamentos. Las dos plantas grandes del extremo de la calle 98B son las únicas que forman una pareja de alas en ese frente. Sus áreas en el mapa son de unos 340 y 297 m². La atribución es probable. La placa, la disposición de las viviendas, el acceso y la altura exacta se desconocen. Se usó una separación vertical de 3,12 m por piso más pretil. La modulación de las ventanas, el estuco claro, los perfiles, el vidrio y la azotea son provisionales.

La consulta de [ValorTotal para Castilla Vieja](https://valortotal.com.co/edificio/barranquilla/conjunto-castilla-vieja) devolvió 16 viviendas y 21 registros entre estacionamientos y depósitos, incluidos 20 estacionamientos numerados. La ficha de la 98B también menciona 20 estacionamientos numerados. Ambas fichas indican 1986. Las cifras de viviendas difieren de la consulta anterior recogida en [castillaVieja.md](castillaVieja.md). Se mantienen las dos referencias para poder revisar la discrepancia.

Los nueve rectángulos tienen entre 3,35 y 3,85 m de fondo y suman unos 49 m de ancho dentro de una franja de 54 m. La geometría es compatible con cubiertas bajas. El registro no ubica allí los estacionamientos ni indica si son cubiertos. La altura de 3,12 m, el techo de nervios, los apoyos metálicos y la pantalla hacia la calle son una aproximación. No se asignaron cupos, vehículos, rótulos ni vados. Se conservan las colisiones de planta del mapa, incluidos los bajos de esas cubiertas.

### Fotos por conseguir

[El Heraldo](https://www.elheraldo.co/local/2012/10/15/continuan-apagones-en-villa-santos-85522/) sitúa Castilla Vieja sobre la carrera 50. Su [imagen de Villa Santos](https://www.elheraldo.co/resizer/v2/FJKZJGEWDZE7TLOONNNJHUOZXA.jpg?auth=4d7736eeb58ccb69d10e1c28c7cbf15ae93b882ae06ce210792bf5ee91579fc4&height=386&quality=70&smart=true&width=760) carece de elementos suficientes para identificar estos once exteriores. La [ficha del conjunto en Aptología](https://aptologia.com/conjunto/barranquilla/castilla-vieja) tampoco permitió asociar una vista del exterior a estas plantas. No se aplicaron esas imágenes al modelo.

Para verificar la entrada hace falta una toma de la 98B que muestre los dos brazos y la pieza baja entre ellos. Una vista desde la carrera 50 hacia el patio permitiría comprobar el uso de las nueve piezas, el tipo de cubierta y la ubicación de los pasos entre la acera y el conjunto.

## Comprobaciones aisladas

- Las once anclas cayeron cada una en su única planta de la celda `-13005`.
- Con Three.js, el terreno y `tallerUrbano`, los dos bloques generaron 508 instancias a media distancia y 1.340 de cerca. Las cubiertas generaron 148 y 411, respectivamente. Los rayos centrales de las cámaras tocaron las mallas a 14,92 y 16,85 m.
- De 9.628 esquinas de base revisadas entre ambos niveles de detalle, todas quedaron dentro de la huella correspondiente y del contorno del conjunto. Ninguna cayó en otra planta. La distancia mínima muestreada al borde de las vías fue de 5,39 m.
- Ambas vistas parten fuera del recinto y de las plantas. El módulo conserva los huecos entre edificios y no añade límites de circulación, modifica pasajes ni sustituye el acceso de la residencia. Las comprobaciones de geometría no miden el rendimiento en un móvil.

# Calles públicas, conjuntos y senderos

## Procedencia

La base procede del extracto de [Colombia en Geofabrik](https://download.geofabrik.de/south-america/colombia.html) fechado el 26 de diciembre de 2026 a las 21:21:21 UTC. Las trazas y las etiquetas corresponden a [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) y se distribuyen bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). El módulo `dist/barranquilla/restricciones.js` incorpora la tabla derivada. El recorte incluye localidades vecinas y las [365 zonas residenciales con nombre](../residencias/RESIDENCIAS.md) se limitan al distrito.

El extractor urbano original conserva la geometría pero descarta algunas etiquetas de paso. Por eso la generación de esta capa vuelve al archivo PBF. Cada una de las 28.826 trazas terrestres se asoció por la serie completa de vértices en decímetros. Las 42 trazas restantes representan la pista y las calles de rodaje. Se respetan los índices de los 123.191 segmentos originales para conservar referencias a las fachadas y a los recorridos.

## Reglas del juego

- Se leen `access`, `motorcar`, `motor_vehicle`, `vehicle`, `foot`, `service`, `highway` y `barrier`. Para cada modo de viaje tienen prioridad los permisos más específicos. Un sendero con permiso explícito de paso a pie puede cruzar un acceso restringido para automóviles.
- Los estacionamientos, las entradas de vehículos, las vías exclusivas de buses y los accesos restringidos quedan fuera de las rutas de paso de los carros y del tráfico aleatorio. El Transmetro como pasajero sigue su recorrido independiente.
- Los portones se comparan con los extremos de los segmentos. Se conservan los permisos explícitos. Una barrera sin más datos en una vía pública importante no basta para declararla privada.
- Se comprueba si el punto medio de un segmento cae dentro de un conjunto, un estacionamiento, un parque, un jardín o una zona de juegos. Dentro de los conjuntos se tratan como internos los accesos de servicio salvo callejones y los tramos de clase residencial sin nombre cuando no hay un permiso público registrado. Se preservan las calles de paso con nombre que atraviesan el contorno si no se conoce una restricción.
- Los tramos de servicio sin nombre dentro del parque se interpretan como senderos cuando no son de estacionamiento o de acceso vehicular explícito. Los caminos ya marcados para peatones permanecen disponibles en el GPS a pie donde se permiten.
- La búsqueda por dirección, la visita por enlace a una calle, el avance entre tramos y las rutas usan los mismos permisos. El punto anterior de Senza, en la vía interna 116245, se trasladó a la calle 98. Se conservan la dirección de referencia y el edificio hacia el que se mira.

Estas reglas interpretan los datos para el simulador. El centro de un tramo puede caer de un solo lado del límite aunque una parte atraviese el predio. Las barreras ausentes de OSM, los permisos condicionales y los cambios posteriores al corte pueden diferir de la calle real.

## Cobertura

| Medida | Tramos |
|---|---:|
| Ejes compatibles con conducción pública | 80.082 |
| Tramos disponibles a pie | 106.880 |
| Ejes excluidos del conjunto anterior de calles para carros | 19.972 |
| Internos o de servicio restringido | 17.503 |
| Con restricción de acceso, incluidos exclusivos de bus | 15.555 |
| Con barrera de paso identificada en un extremo | 3.257 |
| En parques, jardines y zonas de juegos | 3.653 |
| De uso peatonal sin autos en esas zonas verdes | 3.439 |

Las categorías se superponen. En 241 de los 365 recintos hay al menos un segmento interior identificado por su punto medio. Los demás pueden tener entrada desde la calle sin un eje interior cartografiado.

## Comprobación y reproducción

Usa el mismo archivo de Colombia que sirvió para generar la ciudad. La revisión de la geometría se ejecuta antes de aplicar la tabla de restricciones en el navegador. Una red nueva requiere regenerarla y revisar los recuentos.

```sh
python3 source/barranquilla/conjuntos/extraer_vias.py /ruta/colombia-latest.osm.pbf > /tmp/barreras.ndjson
python3 source/barranquilla/conjuntos/clasificar.py /tmp/barreras.ndjson
node source/barranquilla/conjuntos/prueba_vias.mjs
node source/barranquilla/red_calles.mjs > /tmp/calles-publicas.ndjson
```

La prueba de conectividad recorre el grafo desde Ventana al Mundo en el sentido de conducción, luego en sentido inverso y por último a pie. Los 365 puntos de visita y las 20 paradas principales son alcanzables en esos tres recorridos. La prueba inspecciona también las rutas del GPS hacia seis conjuntos y verifica que los enlaces de calles restringidas no se acepten como puntos de conducción. Se revisó el avance de 12 m en ambas direcciones en los 80.082 segmentos públicos.

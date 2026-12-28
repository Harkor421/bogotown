# Paraderos y tipos de hoja en el área jugable

El juego muestra puntos de espera de buses ubicados por colaboradores de OpenStreetMap en Barranquilla y municipios vecinos. Las rutas y las referencias de los carteles proceden del mapa. Pueden haber cambiado y no indican servicio en tiempo real. El recorrido jugable de las troncales de Transmetro continúa separado.

## Qué se dibujó

| Elemento | En los datos preparados | En la prueba con todas las celdas |
|---|---:|---:|
| Paraderos | 492 | 412 |
| Con nombre | 475 | 397 |
| Con número o referencia | 397 | 339 |
| Marquesinas | 113 | 92 |
| Bancas | 48 | 38 |
| Papeleras | 25 | 21 |
| Palmas | 118 | 94 |
| Árboles de hoja ancha | 322 | 249 |

La consulta se hizo en el archivo de [Colombia de Geofabrik](https://download.geofabrik.de/south-america/colombia.html) con fecha de cabecera 26 de diciembre de 2026, 21:21:21 UTC. Atribución a los [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), licencia [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). El archivo derivado `puntosParadero.js` conserva los ID originales y las coordenadas del juego en decímetros. Para consultar la ficha de cada elemento se agrega su ID a `https://www.openstreetmap.org/node/`. Dos ejemplos de la red alimentadora son [A8-2, parada 20](https://www.openstreetmap.org/node/1962090705) y [A9-3, parada 4](https://www.openstreetmap.org/node/9254336695).

La [fotografía publicada por La Metro Noticias](https://www.lametronoticias.com/ubicacion-de-paraderos-de-transmetro-responde-a-la-planeacion-de-cada-ruta/) orienta la señal azul con pictograma lateral de bus, el poste claro y el toldo de arco rebajado. El diseño de banca, soporte y papelera y las dimensiones son aproximaciones comunes. La placa inferior contiene el nombre y la referencia documentados, sin logotipos. El renderizador genera los letreros en un único atlas local de 2048 × 2048 y reutiliza la malla de mobiliario para la estructura. No se incluyen fotos como texturas.

## Filtros y límites

Se encontraron 509 nodos candidatos. Siete estaban fuera de las celdas de edificios, seis carecían de confirmación de plataforma de bus o indicaban la posición de detención del vehículo, y cuatro estaban a menos de 65 m de alguna de las 15 estaciones troncales ya representadas. Se aplicó también un control de separación de 3 m entre candidatos. Los nombres y códigos son las etiquetas `name` y `ref`. Se incorpora cada pieza adicional cuando su etiqueta `shelter`, `bench` o `bin` indica `yes`. Falta de dato no significa que la pieza esté ausente en la calle.

El emplazamiento se comprueba contra los edificios cercanos, las calzadas y los elementos ya reservados. En calles estrechas se prueba primero un módulo más compacto y después solo la señal. Si no cabe, se omite. De los 412 puntos admitidos en esta prueba, 265 conservaron sus coordenadas originales y 147 requirieron un ajuste perpendicular a la vía de hasta 1,71 m por la anchura de los carriles del juego. En 80 casos la prueba descartó el punto completo. La reserva corresponde a mobiliario visual. El módulo no modifica el cálculo de recorridos ni las colisiones del jugador.

Para la vegetación se cruzan los [tipos de hoja](https://wiki.openstreetmap.org/wiki/Key:leaf_type) con los árboles ya registrados en el juego por coordenadas exactas. En 440 puntos existe coincidencia. Las etiquetas `palm` y `broadleaved` eligen las dos formas disponibles. Se conservan las reglas de separación, límite por celda, entradas y visibilidad del juego. En Chromium se dibujaron 343 árboles con dato, todos con la forma correspondiente. El tipo de hoja no identifica la especie botánica concreta.

## Reproducción

El archivo de entrada usado tiene SHA-256 `38e97a1fc230b3c46f59c55eae35ef10d04bce4447dfbd86be6e1e0de7e70114`. El enlace de descarga cambia con cada actualización. El recorte `referencias.ndjson` obtuvo SHA-256 `74e852e0d7ddc6a7b7d306b7af02b65ee7d06a1f24990f00de841bd69cd97ab0`.

Ejecutar en un directorio de trabajo con los scripts de preparación y los módulos, mediante Node 20 o posterior, Python 3 y Shapely. La variable B señala el directorio absoluto del juego ya compilado, con geografia.js, pasajero.js, mobiliario.js y datos. Copia los scripts de esta carpeta en un directorio temporal vacío y ejecútalos allí. El último paso usa los módulos de la versión compilada. Compara el archivo generado con el que está instalado antes de reemplazarlo.

```sh
B=/ruta/absoluta/dist/barranquilla
node seleccion.mjs /ruta/colombia-latest.osm.pbf > referencias.ndjson
node preparar.mjs "$B" referencias.ndjson
cmp puntosParadero.js "$B/puntosParadero.js"
node auditar.mjs "$B"
node validar.mjs "$B"
python3 validar.py
node validar_paraderos.mjs "$B"
```

La prueba de Chromium añade las reservas de semáforos del motor y verifica las coordenadas de los árboles al construir todas las celdas con referencias. Las vistas de control usan suelo y calzada simplificados. Las cifras de elementos visibles pueden cambiar con los edificios, las estaciones o los límites de las celdas.

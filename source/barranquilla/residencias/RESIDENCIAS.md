# Recintos residenciales de Barranquilla

Se seleccionaron 365 polígonos OSM con nombre y uso residencial, con toda la geometría dentro del Distrito. Incluyen conjuntos y edificios individuales, algunas urbanizaciones y manzanas con nombre. Una fila describe un área cartográfica. No representa un censo de edificios ni acredita la vigencia de una portería. Las vistas se calculan desde la calle y no suponen permiso de entrada.

## Integración en el juego

La capa final se genera con `python3 source/barranquilla/residencias/empaquetar.py /ruta/salida/residencias.json`. Al descomprimir `residencias.bin` se obtienen `lista` y `construcciones`. El segundo campo contiene las dos piezas de [Las Brisas](BRISAS64.md). En el visor se ajustó también el punto y la orientación de Torres de Montreal para ver la fachada desde Carrera 44B. Quedan 360 vistas a partir de la vía y 5 de selección manual. El resto del documento describe la selección automática previa a ese último ajuste.

## Formato de preparación

Cada fila de `residencias.json` contiene los campos siguientes, en este orden.

| Índice | Contenido |
|---|---|
| 0 | Identificador numérico de vía OSM del polígono residencial. Es distinto de las vías OSM empleadas para edificios dentro del mismo recinto. |
| 1 | Nombre cartográfico tal como figura en el extracto. Hay tres nombres repetidos en sitios distintos, por lo que la clave debe ser el identificador. |
| 2 | Domicilio si lo hay. Cuando no hay vía declarada o no coincide con la disponible, se identifica la aproximación con “Acceso estimado por” o “Vista cercana desde”. |
| 3 | Clave para `puntoCalle(red,clave)`. Los cuatro hitos manuales llevan `null`. |
| 4 y 5 | X y Z del punto hacia el cual mirar en metros locales. Son interiores al polígono. Nunca situar al jugador en estas coordenadas. |
| 6 | Anillo OSM cerrado en decímetros absolutos como lista plana X,Z. El último vértice repite el primero. Para pasarlo a metros multiplicar por 0,1. |

Los 361 puntos de calle automáticos tienen claves distintas. Para el ángulo del jugador en una llegada peatonal se puede usar este fragmento.

```js
const [id,nombre,direccion,clave,u,v] = fila
if (clave != null) {
  const c = puntoCalle(red,clave)
  if (c) {
    const a = Math.atan2(u-c.x,c.z-v)
    const visita = {x:c.x,z:c.z,a,n:nombre,direccion,aPie:true,tramo:c,mirar:{x:u,z:v}}
    // Entregar visita al sistema de llegadas del juego.
  }
}
```

La cámara activa incluye siete accesos manuales. Con respecto a la primera tabla, incluye ahora Torres de Montreal, [Firenze](../miramar/FIRENZE.md) y [Mirador del Caribe](../catastro/MIRADOR_CARIBE.md). Las otras 358 llegadas mantienen el tramo de referencia.

Los cuatro hitos manuales originales permanecen en la tabla para recuperar su área. Son [Barcelona](https://www.openstreetmap.org/way/701496877), [Tarragona](https://www.openstreetmap.org/way/701496878), [Brisas del Mar](https://www.openstreetmap.org/way/701496883) y [Horizontes de Miramar](https://www.openstreetmap.org/way/948301993). En este último OSM da Carrera 43 #98-108 y la capa municipal de direcciones 105 también presenta #98-106 cerca del extremo oriental. Se conserva el dato OSM en la tabla.

## Cobertura

Del recorte metropolitano de 604 polígonos, 365 se encuentran íntegramente en el límite 08001 y 7 lo cruzan. Se descartaron los siete fronterizos, incluidos dos con más del 95 % de área local. El resto está fuera. Se exige nombre y etiqueta `landuse=residential`. No se añadieron nombres a áreas anónimas.

| Vistas automáticas | Total | Interpretación |
|---|---:|---|
| Calle indicada en la dirección | 291 | Coincidencia directa o del alias vial empleado por el juego. |
| Acceso sobre una vía alternativa | 4 | Se indica el nombre de la calle efectiva además del domicilio. |
| Vista lejana sobre una vía alternativa | 2 | En ambos casos la calle de la dirección consta en obras en OSM. |
| Sin dirección de calle | 64 | Se indica la vía próxima elegida, sin atribuirla como domicilio. |

Los 169 puntos de aproximación de esta edición que aprovechan una intersección con una vía de servicio siguen siendo estimaciones. El resto se orientó al polígono mediante proyección del centro interior o del borde al eje de la calle y evaluación de varios puntos del tramo. Tiene prioridad la calle exacta cercana. Se normalizan el prefijo Avenida para Calle o Carrera y el alias Avenida 11 de Noviembre para Carrera 54 que usa `direcciones.js`. Se priorizan los tramos con nombre y ángulos de vista cercanos a la perpendicular. Se excluyen puentes, rotondas, tramos internos completos, vías de Transmetro y clases de circulación no válidas para el recorrido.

| Inmueble con alternativa | Domicilio en OSM | Aproximación de juego |
|---|---|---|
| La Colina Campestre 1 | Carrera 35 #84-215 | Calle 87 |
| La Colina Campestre 2 | Carrera 35 #84-41 | Calle 84 |
| Aria | Calle 99C #65-107 | Calle 99B |
| Portal de San José | Calle 47 #21B-69 | Avenida de La Cordialidad |
| Puerto Verde | Carrera 19A Sur #92-55 | Calle 94 a 64 m del recinto |
| Senza | Carrera 19A Sur #92-135 | Vía sin nombre a 60 m del recinto |

La [Carrera 19A Sur frente a los dos últimos sitios](https://www.openstreetmap.org/way/1535329966) figura en construcción en el extracto. Los enlaces abren un tramo transitable de la red. El dato de distancia mide la separación más corta del eje elegido al borde del área. No es una ruta a la portería. No se verificaron placa por placa los números consignados en OSM ni las fachadas de cada recinto.

## Reproducción

Se usó el extracto colombiano de [Geofabrik](https://download.geofabrik.de/south-america/colombia.html) con marca temporal 2026-12-26T21:21:21Z. El archivo `colombia-latest.osm.pbf` usado entonces tenía SHA-256 `38e97a1fc230b3c46f59c55eae35ef10d04bce4447dfbd86be6e1e0de7e70114`. El nombre latest cambia. Los resúmenes en `estadisticas.json` identifican también el recorte, la capa y la red vial comprimida. El perímetro de referencia procede del [IGAC, municipios, código 08001](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1), en WGS84. Se verificó la misma salida con la descarga de `source/barranquilla/catastro/informe_barrios.py` y con la copia local que conserva la capitalización original de los campos del IGAC.

Con Python 3.10 o superior, Shapely 2.2 y Node 22 o superior, ejecutar desde la raíz del proyecto. El script de Python requiere `comprobar.mjs` en la misma carpeta.

```sh
node source/barranquilla/extraer.mjs /ruta/colombia-latest.osm.pbf > /ruta/completo.ndjson
python3 /ruta/residencias.py /ruta/completo.ndjson /ruta/distrito.geojson dist/barranquilla /ruta/salida
```

Al cambiar las vías se debe regenerar la tabla. La numeración de tramos depende de la red y del orden de sus datos. En el proceso, `comprobar.mjs` lee los módulos y ficheros locales del juego, resuelve cada enlace con `puntoCalle`, verifica su posición y nombre, descarta agua y aplica una holgura de 1,75 m por medio de `ocupaEdificio` en las huellas. También muestrea cada 0,75 m el trayecto visual hasta un metro antes del borde del predio para detectar otras construcciones. No hubo oclusiones de ese tipo entre las filas elegidas. Los árboles, vehículos, cercamientos, modelos especiales ajenos a las huellas y cambios posteriores del juego pueden afectar la vista. Los objetos `auditoria.json`, `candidatos.json`, `seleccion.json` y `estadisticas.json` son para revisión. Solo se necesita `residencias.json` en el juego.

Los nombres, direcciones, perímetros y la red vial proceden de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Para validar los puntos se usaron las geometrías del juego, incluidas las de la [Gerencia de Gestión Catastral de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer) bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). La tabla exporta los contornos residenciales OSM sin sustituciones catastrales.

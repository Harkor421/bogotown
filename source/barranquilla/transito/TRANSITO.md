# Semáforos y paraderos de Barranquilla

## Fuentes y cobertura

Se contrastaron las calzadas del juego con estos conjuntos públicos.

| Fuente | Fecha de los datos | Registros |
| --- | --- | ---: |
| [Semaforización de la Alcaldía Distrital de Barranquilla](https://www.datos.gov.co/en/Transporte/semaforizacion/xknx-agu2) | 19 de octubre de 2026 | 351 |
| [Paraderos del Sistema de Transmetro S.A.S.](https://www.datos.gov.co/Transporte/Paraderos-del-Sistema/hxy3-94yh) | 28 de septiembre de 2020 | 928 |
| [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL 1.0, mediante [Geofabrik](https://download.geofabrik.de/south-america/colombia.html) | 26 de diciembre de 2026 | 771 puntos de señal y 492 de parada |

La fecha de actualización de metadatos de Transmetro de septiembre de 2026 no
cambia la antigüedad de sus datos. Las rutas y los números de parada pueden
haber cambiado. Los horarios, ciclos y recorridos del juego son simulados.

El archivo `transitoMunicipal.json` conserva una reducción de las dos fuentes
colombianas obtenida de los recursos públicos [xknx-agu2.json](https://www.datos.gov.co/resource/xknx-agu2.json)
y [hxy3-94yh.json](https://www.datos.gov.co/resource/hxy3-94yh.json). La posición
está en decímetros del juego desde 11° N, 74,8° O. El eje X crece hacia el
oriente y el Z crece hacia el sur. Se conservan el índice municipal y estado
del punto de señal, o el código, orden de paso e indicador de estación de la
parada de bus. Los nombres de los domicilios se excluyen de la reducción.
SHA-256 de la reducción usada en esta versión, en hexadecimal.

```text
14eea59d025ee2656e7b496ede28904bf58a48bbebbef510c3bbc494914a22c9
```

## Semáforos

El generador busca el nodo exacto de cada señal de OSM y, si hace falta, una
aproximación pública a menos de 14 m. Da prioridad a cruces y vías principales.
De la fuente municipal, 333 filas coinciden con nodos ya identificados en
un radio de 23 m y 12 aportan un nodo adicional en un radio de 28 m.
Cuatro filas en obras quedan fuera de los controles activos. Dos no tuvieron
un emparejamiento seguro con la red rodada, en la glorieta de La Aleta y en
la Calle 85 con Carrera 52. El archivo `enlaces.csv` permite revisar las 351
decisiones. Los anclajes son aproximaciones a la intersección, y la posición
lateral de cada poste se calcula en función de la anchura del carril.

En un cruce con varias calzadas se omiten los ramales interiores de menos de
24 m que vienen directamente de otra señal. Se descartan también las
aproximaciones repetidas a menos de 16 m longitudinales y 3,35 m transversales.
Un nodo puede terminar con más de un sentido de llegada. El resultado tiene
675 nodos de control y 1.145 aproximaciones. Cada poste necesita una franja
libre y se aparta de los cruces de peatones. La prueba de espacio admite 1.134
postes, de los que 19 incluyen módulo peatonal y 10 son preventivos.

Los focos están agrupados en la misma malla de luces del mobiliario y comparten
con los vehículos el ciclo de 26 segundos por eje. Los preventivos destellan
en ámbar y no introducen una detención cíclica en el tráfico. Los cruces
peatonales llevan pulsador decorativo y figuras de caminar y esperar. El
pulsador y el poste son elementos visuales. Su aspecto se basa en las
[instalaciones de la Calle 53 con Carrera 44](https://www.barranquilla.gov.co/transito/se-habilita-nuevo-semaforo-en-la-calle-53-con-carrera-44)
y las [fotografías de cuatro intersecciones publicadas por Emisora Atlántico](https://emisoraatlantico.com.co/local/barranquilla-pone-en-funcionamiento-cuatro-nuevas-intersecciones-semaforizadas-para-mejorar-la-movilidad/).
En la Calle 99 con la Carrera 53 se prueban ambos sentidos de cada avenida.
El cruce con la Carrera 55 tiene tres aproximaciones por ser esta de un solo sentido.

## Paraderos

Una fila de Transmetro representa una visita de ruta. Varias visitas pueden
corresponder al mismo poste. Se excluyeron 162 filas de estaciones o de sus
inmediaciones y 7 sin vía admisible. Otras 491 coincidieron con OSM y 41 con
otro punto de Transmetro. La comparación favorece una coincidencia en el mismo
andén y admite más distancia si coincide el código de ruta. Los puntos sin una
franja libre a menos de 10,1 m se descartan, lo que ocurrió con otras 35 filas.
Se incorporaron 192 paradas a las 492 del [recorte previo de OSM](../entorno/PARADEROS.md).

Los identificadores positivos son nodos de OSM. Los negativos identifican la
fila de Transmetro contando desde uno. El símbolo se orienta por la calzada.
Se conserva el punto original en `paradasOSM`. El generador reubica 72 símbolos
con un ajuste de hasta 5,1 m en el mismo costado para compensar las anchuras
de la vía simulada. La construcción por celda todavía admite un desplazamiento
perpendicular de hasta 1,75 m. Se respeta la presencia de marquesina, banca y
papelera observada en OSM. No se presupone equipamiento para las adiciones que
únicamente tienen posición y ruta.

La prueba admite 650 paraderos de 684 candidatos, entre ellos las 192 adiciones,
y contabiliza 97 marquesinas, 42 bancas y 21 papeleras. Los rótulos se comparten
en un solo atlas de 2048 × 2048. La placa azul se basa en una
[imagen del paradero publicada por El Espectador](https://www.elespectador.com/colombia/barranquilla/este-es-el-nuevo-precio-del-pasaje-de-bus-y-transmetro-en-barranquilla-en-2025/).
Las fotografías se consultaron como referencia visual. No se cargan al jugar.

## Reproducción y pruebas

Ejecutar desde la raíz con Node.js 20 o posterior y el mapa del proyecto.

```sh
node source/barranquilla/transito/generar.mjs --verificar
node source/barranquilla/transito/prueba_transito.mjs --todo
```

La comprobación cubre las 580 celdas con candidatos. Prueba los espacios
reservados, las transformaciones, el atlas, la lógica de aproximaciones y las
mallas reales en todas las celdas. Sin `--todo` el paso de construcción de las
mallas se limita a Buenavista. No sustituye una inspección sobre el terreno.
Otros elementos de la escena pueden ocupar algunas posiciones y reducir el
número visible. El inventario no cubre todas las empresas de transporte urbano.

Para actualizar las fuentes desde el portal de datos y regenerar las dos
salidas, con conexión a internet, ejecutar estos comandos antes de las pruebas.

```sh
node source/barranquilla/transito/descargar.mjs
node source/barranquilla/transito/generar.mjs
```

El orden de los tramos de la red determina los índices de aproximación.
Regenerar después de sustituir la cartografía o los puntos de OSM. Si se
actualiza el recorte anterior de paraderos, conservar `paradasOSM` como nombre
de la lista original y el bloque de consolidación de `puntosParadero.js`.
El generador comprueba la igualdad byte a byte del archivo de datos compilado
con la opción `--verificar`.

## Actualización conjunta

Desde la raíz, `node source/barranquilla/transito/actualizar.mjs` reproduce la capa usando la última descarga guardada. Si se añade `--descargar`, primero consulta los dos recursos públicos. El script reconstruye la señalización, las paradas, los daños y los accesos, comprueba el mobiliario y termina con una prueba del mapa y del juego. No despliega el resultado. Si varía la cobertura, revisar los cambios de conteo y los puntos descartados antes de actualizar la referencia de las pruebas.

El mapa expone una posición por nodo con al menos un poste y una por parada representada. De 675 nodos, 674 tienen sitio para algún poste y 1 queda sin elemento visible. Un cruce de calzadas separadas puede ocupar varios nodos. Los filtros listan las primeras 80 coincidencias para mantener la fluidez en el celular. La capa completa permanece disponible para búsquedas y para seleccionar marcadores en el plano. Los datos de paraderos documentan las señales, no un servicio nuevo de buses en cada ruta.

El generador de daños solo utiliza los cruces validados en [reportes.json](../calzadas/reportes.json). Registrar un informe nuevo requiere dirección, fecha y fuente. Los edificios comunes tienen un [acabado de fachada](../norte/MATERIALES_FACHADAS.md) que varía por materiales y responde a la luz. La posición de cada ventana o puerta puede diferir de la construcción original.

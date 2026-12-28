# Calle 98 y carrera 51 · contraste de pendientes

**Recomendación del 27 de diciembre de 2026. Conservar la rasante instalada.** Los dos haces de ICESat-2 que cruzan la calle 98 sugieren que la calzada podría estar más baja en el tramo de las carreras 49C a 51B. Proceden de una sola pasada. El radar SRTM y el modelo óptico ASTER no corroboran un descenso generalizado de 2 m. El ensayo queda separado del juego. Ninguno de los programas escribe en el terreno instalado.

## Qué se midió

El 5 de junio de 2022, dos haces del paso 1132 cruzaron la calle 98 con 179,1 m de separación entre los puntos centrales de las muestras. El primer grupo se había identificado en el [estudio de Miramar](../laser/LASER_MIRAMAR.md). El segundo se recuperó al agrupar las observaciones por cruce continuo en lugar de cortarlas en franjas fijas de 8 m. Un recorte de mayor extensión de la misma pasada no constituye otra medición independiente.

| Tramo del juego | Haz | Fotones | Metros con retornos | Altura del láser | Juego | Juego menos láser | Ensayo menos láser |
|---|---|---:|---:|---:|---:|---:|---:|
| 46379, hacia la carrera 49C | gt1l | 21 | 4 | 87,68 | 90,78 | +3,12 | +1,12 |
| 118614, junto a la 51B | gt1r | 4 | 3 | 87,34 | 91,16 | +3,81 | +1,83 |

Las alturas son metros. La mediana de las diferencias emparejadas puede diferir de la resta de medianas. El centro del primer grupo está en x −3240,113 y z −1054,038, el segundo en x −3158,220 y z −1213,324. El segundo sirve de control espacial del sentido de la desviación. Ambos se conocían al diseñar la prueba. No hay un grupo independiente reservado para validación temporal ni suficientes puntos para atribuir a toda la calle una pendiente específica.

Los datos de contraste de [perfil.json](perfil.json) y [copernicus.json](copernicus.json) son cotas de superficies. Se trata de celdas de aproximadamente 30 m, potencialmente mixtas entre pavimento, follaje, edificios y laderas. No miden el asfalto por separado. Se muestran SRTM y ASTER ajustados aproximadamente de EGM96 a EGM2008. En ambos cruces la conversión resta alrededor de 0,98 m.

| Tramo | Copernicus GLO-30, original | SRTM | ASTER | Conclusión |
|---|---:|---:|---:|---|
| 46379 | 90,46 | 93,02 | 100,02 | Los tres quedan por encima del láser. |
| 118614 | 89,79 | 92,02 | 88,02 | El óptico se aproxima al láser. El radar queda por encima del juego. |

Se buscaron otros pasos con seis recortes pequeños de la calle 98. Cinco no devolvieron fotones de confianza alta y uno del 5 de febrero de 2020 devolvió 617 fotones más al este. En el tramo 38029 de la carrera 51B, la mediana de ese pase da +2,16 m de diferencia con el juego. Los puntos no están sobre el mismo cruce. No puede inferirse la ausencia de otras mediciones de la zona.

## Qué pasa en la carrera 51

En el tramo 64372 del haz gt1l hay ecos bajos alrededor de 80,2 m junto a otros de 88–94 m. La dispersión de alturas por metro alcanza 8,43 m. Se descarta. En el 64374, gt1r apenas da unas pocas observaciones alrededor del borde. No se ha medido la pendiente local del tramo 64375, donde la simulación presenta el máximo.

Para verificar la subida en conjunto se siguieron 201,37 m de los tramos 64371 a 64376. El desnivel es 11,10 m en el juego, 11,00 m en SRTM, 13,00 m en ASTER y 10,13 m en Copernicus original. El ensayo deja 11,08 m. Es una coincidencia razonable del orden de magnitud del desnivel global. Las posiciones intermedias difieren entre sensores. Las alturas de SRTM en ambos extremos del recorrido se apartan menos de 0,22 m del modelo vigente y unos 1,8 m de la propuesta.

La primera prueba aumentaba la pendiente longitudinal máxima de 8,28 % a 9,96 % en 18 m. Se descartó. La variante separada [corredor98.mjs](corredor98.mjs) conserva 8,28 % y no cambia el máximo en 4 m, de 9,87 %. En la calle 98 la máxima en 18 m bajaría de 5,58 % a 5,09 %. En la 51B subiría de 6,47 % a 6,86 %. La máxima transversal de la 51B cambiaría de 3,73 % a 6,51 %, otro motivo para retener la propuesta hasta tener más control de campo.

## Controles y alcance

El ensayo reduce como máximo 2 m en una zona elíptica con centro aproximado en x −3199 y z −1134. Se desvanece hacia el exterior y evita el vaso de piscina próximo a la 51B. La forma y amplitud son hipótesis de simulación. Se ensayan 3431 nodos de 8 m en memoria. El programa verifica que no coinciden con agua de la red vial ni con el entorno inmediato de los nodos de las terrazas. Las cotas de los 22 testigos IGAC y de los 26 testigos del levantamiento de 2022 permanecen idénticas. La más próxima de esas señales al centro del ensayo es 5-AT-8, a 1211 m. Estos testigos sirven para confirmar que no se alteran otras zonas.

Se examinan 3239 posiciones en 253 tramos. En [propuesta.json](propuesta.json) los cuatro componentes de cada máximo son pendiente longitudinal en 18 y 4 m, transversal en 6 m y diferencia de pendientes longitudinales consecutivas, en porcentaje o puntos porcentuales. En 610 plantas de edificios próximas cambia la cota central de 266 y ninguna pasa a tener menos de 1,4 m libres en la esquina más alta según la prueba de cimentaciones. No se ha regenerado el fondo de horizonte ni se han modificado los perfiles del juego.

También se hallaron diferencias en calle 84, tramo 46108, con +5,23 m en diciembre de 2019, y carrera 43, tramos 122537 y 15947, con +2,83 y +4,15 m en junio de 2022 y octubre de 2025. Son otras ubicaciones con margen de 3 m. La huella del pulso puede salir de la vía y los modelos gruesos no corroboran los valores del láser. No se proponen ajustes en estos sitios.

## Repetición

Se conservan ocho recortes generales y seis pequeños, con fechas, identificadores CMR, extensión de cada uno y huellas de verificación en [granulos.json](granulos.json). Los CSV de ATL03 obtenidos de OpenAltimetry no incorporan el nombre del gránulo. Su referencia se asigna por fecha y órbita conforme al [catálogo de NASA](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=ATL03&version=007&point=-74.835,11.005&page_size=35). Hay en total 59.287 retornos con confianza de señal alta. El filtro exige una vía con nombre sin marca de puente, cota de juego de al menos 53 m, centro fuera de agua y separado de las huellas construidas al menos 8 m. Se agrupan fecha, haz y vía, cortando al encontrar un vacío de más de 6 m sobre el eje norte-sur. Se requiere que haya al menos tres intervalos de un metro con retornos. Se calculan medianas por metro para evitar dar demasiado peso a un pulso.

Con dispersión menor de 0,8 m tanto en altura por metro como en residuo por metro se obtienen 48 grupos con el centro a un metro o más del borde, 5 a tres metros y 2 a 5,5 m. El último umbral se aproxima al radio nominal del pulso. No incluye el error de posición ni posibles fallos de anchura de la red. Los dos únicos del último grupo son los de la tabla. En los cuadros del ensayo figuran también grupos exploratorios con dispersión del residuo inferior a 0,8 m.

En esta carpeta, con Node 20 o posterior, se puede indicar la ruta absoluta de la edición local como primer parámetro. Si esta carpeta se instala como `source/barranquilla/relieve/calle98` se permite omitirla. Se comprueban las respuestas sin usar red mientras los archivos guardados estén presentes.

```sh
node fuentes.mjs
node cruces.mjs /ruta/dist/barranquilla > comprobacion-cruces.json
node perfil.mjs /ruta/dist/barranquilla > comprobacion-perfil.json
node ensayo98.mjs /ruta/dist/barranquilla > comprobacion-ensayo.json
diff cruces.json comprobacion-cruces.json
diff perfil.json comprobacion-perfil.json
diff propuesta.json comprobacion-ensayo.json
```

El último programa lee los resultados archivados de perfil y cruces. Para actualizar esas entradas deben revisarse primero las diferencias. Para repetir las consultas láser en otra carpeta vacía, usar `node fuentes.mjs /ruta/otra-muestra`. Para recalcular el muestreo de los TIFF se usa `python3 copernicus.py /ruta/a/tiff /ruta/source/barranquilla/relieve` con las dependencias de comparar_dsm.py. La conversión de datum usa H08 = H96 + N96 − N08. Los nodos de [EGM96](https://cdn.proj.org/us_nga_egm96_15.tif) se verifican mediante geoid96.py. Para [EGM2008](https://cdn.proj.org/us_nga_egm08_25.tif) se reutiliza la cuadrícula de la prueba anterior de Miramar.

## Fuentes

- Datos de [OpenAltimetry](https://nsidc.org/openaltimetry/cite) de la NASA. Neumann y colaboradores, 2025, [ATLAS/ICESat-2 L2A Global Geolocated Photon Data, ATL03 v7](https://doi.org/10.5067/ATLAS/ATL03.007). NASA National Snow and Ice Data Center Distributed Active Archive Center. Khalsa y colaboradores, 2020, [OpenAltimetry](https://doi.org/10.1007/s12145-020-00520-2). Detalles de la [huella de ICESat-2](https://icesat-2.gsfc.nasa.gov/science/specs).
- [SRTM del USGS y NASA](https://www.usgs.gov/centers/eros/science/usgs-eros-archive-digital-elevation-shuttle-radar-topography-mission-srtm) y [ASTER GDEM V3, producto de METI y NASA](https://asterweb.jpl.nasa.gov/gdem.asp), consultados el 27 de diciembre de 2026 con [Open Topo Data](https://www.opentopodata.org/) sobre [SRTM30m](https://www.opentopodata.org/datasets/srtm/) y [ASTER30m](https://www.opentopodata.org/datasets/aster/). La API devuelve cotas en metros enteros. Las muestras se usan como control. Las cuadrículas geoidales de NGA distribuidas por PROJ son de dominio público según los TIFF.
- Señales de la [Red de Control Vertical del IGAC](../CONTROL_IGAC.md) y puntos de chequeo del [levantamiento de 2022](../miramar/COTAS_MIRAMAR.md). Los controles conservan el identificador, las coordenadas locales y la altura observada en testigos.json. Cartografía [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) bajo ODbL. Edificios, red de vías y [atribución de Copernicus](../RELIEVE.md) conforme a la edición del proyecto.

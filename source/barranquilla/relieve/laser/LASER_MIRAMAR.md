# Perfiles láser de Miramar y el oeste de Barranquilla

**Se recomienda mantener el relieve de la Transversal 44.** En los primeros 120 m de cada calzada, el retorno láser más cercano queda a unos 300 m del eje. Estos pases sí permiten revisar puntos de la avenida Circunvalar y la calle 98. No delimitan una corrección sobre la loma. La prueba se ejecuta aparte y no escribe en el terreno ni en las vías del juego.

Las cifras siguientes corresponden al terreno anterior al [ajuste localizado en la Circunvalar](../CIRCUNVALAR.md). En el [informe posterior](ajustado.json) se repite el contraste con la superficie instalada. La Transversal 44 conserva el mismo relieve.

## Dónde hay evidencia

En la avenida Circunvalar, [la señal 08001008 del IGAC](../CONTROL_IGAC.md) está a 36,61 m y el modelo inicial llegaba a 42,41 m. El 31 de octubre de 2022, el haz gt2l de la órbita de referencia 621 pasó junto a la señal. En un radio de 30 m hay diez retornos de alta confianza entre 34,84 y 37,10 m. La mediana es **36,86 m**. Al muestrear el juego en las mismas coordenadas de cada retorno, la mediana de juego menos láser es **+4,99 m**. Los seis retornos que también pasan el filtro de calzada dan la misma mediana. Esto respalda un exceso de altura localizado. Los puntos distan entre 7,89 y 22,96 m de la marca, de modo que no constituyen una segunda nivelación del mismo punto.

La señal 5-AT-8 sirve de contraste. Los 19 retornos a menos de 30 m están a 24,25–28,53 m de la señal y sus alturas abarcan 36,60–46,90 m. Allí la mediana de la diferencia es +0,48 m y la de los cinco retornos próximos a calzada es −1,75 m. La comparación descarta aplicar el mismo desplazamiento a todo el oeste.

En la calle 98, tramo de juego 46379, el haz gt1l del 5 de junio de 2022 deja 21 retornos que superan la prueba más exigente de anchura de vía. Cubren cuatro intervalos de un metro. Su altura central es 87,73 m y su diferencia mediana frente al juego es +3,07 m. Es un solo cruce, a unos 762 m del inicio de la bajada. En la avenida carrera 46, tramo 41853, el haz del 6 de noviembre de 2021 arroja +9,94 m, pero algunos centros quedan a solo 1,54 m del borde estimado. El diámetro de la huella del pulso y la posible presencia de taludes impiden adjudicar toda la diferencia al pavimento.

| Inicio del juego | Identificador | Distancia al retorno más próximo en el inicio | Mínima en los primeros 120 m |
| --- | --- | ---: | ---: |
| Transversal 44, subida | 15047_1064 | 338,9 m | 302,5 m |
| Transversal 44, bajada | 41840_275 | 312,7 m | 299,6 m |
| Carrera 43A | 14053_94 | 287,1 m | 287,1 m |
| Calle 99B | 34059_79 | 401,2 m | 302,3 m |
| Carrera 44B | 13990_59 | 225,6 m | 132,9 m |
| Avenida carrera 46 | 68904_87 | 124,5 m | 24,1 m |

Se usan los puntos del eje a intervalos de un metro en el sentido de la [galería de perfiles](../RELIEVE.md). La distancia es horizontal en el sistema local del juego y considera todos los retornos de alta confianza de esta muestra, incluso aquellos que no pasan el filtro de vía.

## Procedencia y extensión

Se consultaron los [gránulos de NASA CMR sobre Miramar](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=ATL03&version=007&point=-74.835,11.005&page_size=35) y los recortes públicos de la [API de OpenAltimetry](https://openaltimetry.earthdatacloud.nasa.gov/data/openapi/swagger-ui/index.html). La envolvente de un gránulo puede abarcar el sitio aunque el haz efectivo no pase por allí. El rectángulo común a los cuatro pases seleccionados tiene longitudes de −74,846 a −74,825 y latitudes de 10,994 a 11,012, unos 2,3 × 2 km. Es una muestra dirigida a la ladera y ambos costados. No agota las fechas posibles ni acredita ausencia de otras observaciones.

| Fecha UTC | RGT | Haz con señal ATL03 alta | Retornos ATL03 | Segmentos ATL08 |
| --- | ---: | --- | ---: | ---: |
| 2021-11-06 | 690 | gt2l | 487 | 40 |
| 2022-06-05 | 1132 | gt1l y gt1r | 8.779 | 40 |
| 2022-10-31 | 621 | gt2l y gt2r | 1.732 | 13 |
| 2024-10-26 | 621 | gt1l y gt1r | 6.341 | 38 |
| **Total** | | | **17.339** | **131** |

[Granulos.json](granulos.json) conserva los identificadores de archivo, la referencia de CMR de ATL03 y la huella SHA-256 del CSV antes de comprimir. ATL08 incluye el nombre del gránulo en cada fila. En el CSV de ATL03 no figura ese campo, por lo que se cotejaron fecha, órbita, ciclo y segmento con ATL08 y el catálogo CMR. El código 4 de ATL03 representa alta confianza de señal. Puede provenir de vegetación, techos o vehículos. La separación nominal entre pulsos sucesivos es de unos 0,7 m y el [diámetro nominal del pulso](https://icesat-2.gsfc.nasa.gov/science/specs) es de unos 11 m. Un pulso puede devolver varios fotones. Los conteos no representan mediciones independientes del suelo.

## Contraste y sensibilidad

1. Se convierte la altura elipsoidal a una aproximación a EGM2008 mediante H = h − N. La ondulación N se interpola bilinealmente sobre los nueve nodos de [geoid.json](geoid.json). Son las columnas 2523 a 2525 y las filas 1895 a 1897, desde cero, del [GeoTIFF de PROJ](https://cdn.proj.org/us_nga_egm08_25.tif) de 2,5 minutos de arco. La referencia vertical local del IGAC y la altura física de una señal pueden diferir de esa referencia.
2. Se contrasta cada punto con la función real de elevación del terreno. Para las vías se conservan los centros a un metro o más hacia el interior de la calzada de nombre conocido, sin los tramos con bandera 2 del juego. Se excluyen el agua y los puntos dentro de una huella de edificio o a menos de ocho metros de ella. Pasan 855 fotones. No se ha medido el borde real en campo ni se ha descartado toda la vegetación.
3. Se agrupa por fecha, haz, nombre de vía y bandas de 8 m en el eje norte-sur del juego. En cada metro se elige el retorno central al ordenar por altura, el superior de los dos centrales en caso de empate. Se exigen tres intervalos ocupados y se aceptan diferencias entre máximo y mínimo de hasta 0,8 m. Se conservan 26 de 62 bandas sobre 14 vías. La mediana de las diferencias por banda es +3,15 m. De esas 26 bandas, 19 proceden de un mismo pase de junio de 2022. Si se agrupan además por fecha, haz e identificador de tramo, quedan 21 cruces con mediana +3,16 m.
4. Al desplazar cuatro metros el origen de las bandas, la mediana cambia a +3,09 m. Al usar dispersiones máximas de 0,5 y 1,2 m resulta +3,18 m en ambos casos. Ninguna de las 26 bandas conserva un margen mínimo de 5,5 m en todos sus retornos representativos. Si se filtran los fotones con ese margen **antes** de agrupar, quedan 25 candidatos y una sola banda consistente de 21 retornos en la calle 98. El margen equivale al radio nominal del pulso y no incluye error de geolocalización.
5. Como contraste aparte, de 131 segmentos ATL08 se conservan 54 con incertidumbre de altura indicada entre cero y un metro. La mediana de juego menos altura estimada por ATL08 en los centros es +2,51 m. ATL08 resume segmentos de aproximadamente 100 m y deriva del mismo sensor. No añade otra medición independiente de la calzada.

[Resultados](resultados.json) incluye las cifras, las coordenadas locales por banda, los segmentos de calle, las pruebas de sensibilidad, las dos señales próximas y la suma SHA-256 del terreno. Las cifras no estiman la precisión del conjunto de Barranquilla.

## Repetición

Desde la carpeta de este informe, dentro de `source/barranquilla/relieve/laser`, con Node 22 o posterior. La primera instrucción verifica los ocho archivos comprimidos locales. Las dos siguientes repiten el contraste sin red y comparan el resultado.

```sh
node descargar.mjs muestra
node contraste.mjs > comprobacion.json
diff ajustado.json comprobacion.json
```

Se puede ejecutar desde otra carpeta indicando las rutas en orden, `node contraste.mjs /ruta/dist/barranquilla /ruta/muestra /ruta/base_control_igac.csv`. Para solicitar otra vez los ocho CSV en una carpeta vacía, usar `node descargar.mjs /tmp/otra-muestra`. Las consultas son secuenciales, con pausa y verificación de la versión descargada. Si cambia el origen, revisar la respuesta antes de actualizar el manifiesto. Para repetir la extracción de la cuadrícula, usar `python3 geoide.py` con curl, tifffile e imagecodecs. Lee únicamente el encabezado y la tesela que contiene los nueve nodos.

## Citas y condiciones de uso

Muestras consultadas el 27 de diciembre de 2026, hora de Colombia, desde los recortes públicos de OpenAltimetry. Los [metadatos NASA](https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=ATL03&short_name=ATL08&version=007) indican uso libre con cita. Conservar las [referencias del NSIDC](https://nsidc.org/openaltimetry/cite) con el recorte. Los archivos completos de Earthdata pueden requerir inicio de sesión. Se usó el servicio público de consulta de subconjuntos.

- Neumann, T. A., Hancock, D., Robbins, J., Gibbons, A., Lee, J., Brenner, A., Felikson, D., Harbeck, K., Saba, J., Luthcke, S. B., Rebold, T., Reese, A. y Sutterley, T. (2025). [ATLAS/ICESat-2 L2A Global Geolocated Photon Data, ATL03, versión 7](https://doi.org/10.5067/ATLAS/ATL03.007). NASA National Snow and Ice Data Center Distributed Active Archive Center, Boulder, Colorado.
- Neuenschwander, A. L., Pitts, K. L., Jelley, B. P., Robbins, J., Markel, J., Popescu, S. C., Nelson, R. F., Harding, D., Pederson, D., Klotz, B. y Sheridan, R. (2025). [ATLAS/ICESat-2 L3A Land and Vegetation Height, ATL08, versión 7](https://doi.org/10.5067/ATLAS/ATL08.007). NASA National Snow and Ice Data Center Distributed Active Archive Center, Boulder, Colorado.
- Khalsa, S. J. S., Borsa, A., Nandigam, V. y colaboradores (2020). [OpenAltimetry, visualización y análisis de altimetría satelital](https://doi.org/10.1007/s12145-020-00520-2). Earth Science Informatics.
- Cuadrícula EGM2008 de NGA distribuida por PROJ, dominio público según la etiqueta Copyright del TIFF. Cartografía © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL 1.0. Huellas y controles con las fuentes distritales y del IGAC de esta edición. La [documentación del relieve](../RELIEVE.md) recoge la atribución del modelo Copernicus utilizado en el juego.

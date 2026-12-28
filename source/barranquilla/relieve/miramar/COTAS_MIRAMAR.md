# Contraste independiente de la ladera de Miramar

**Recomendación.** Mantener la malla instalada. Las curvas de nivel confirman una rampa pronunciada en ambos sentidos de la Transversal 44. Las diferencias halladas en su tramo central son menores que la sensibilidad de este método. Faltan mediciones directas sobre las dos calzadas para justificar un ajuste más fino.

## Comprobación geodésica

Se usó el [Informe unificado de CI Ambiental, contrato VIL-2022-0067b, 18 de octubre de 2023](https://www.barranquilla.gov.co/wp-content/uploads/2024/10/informe-unificado-afd-baq-v2.pdf#page=64), publicado por la Alcaldía de Barranquilla. Las tablas 3.1, 3.3 y 3.5 de las páginas 66, 67 y 71 registran puntos de georreferenciación y chequeo para los vuelos de 2022. Se excluyó la estación BQLA y se contó GPS1 solo una vez. La [tabla 3.1](https://www.barranquilla.gov.co/wp-content/uploads/2024/10/informe-unificado-afd-baq-v2.pdf#page=66) y la descripción de la página 64 sitúan GPS1 sobre un bordillo de Calle 100 en Miramar. Allí el terreno del juego está 1,23 m por encima de la referencia. Es la única marca de la serie dentro de Miramar y queda a unos 390 m del inicio de la bajada. Los otros 25 puntos corresponden al suroccidente.

Con los 26 controles, la diferencia media del juego menos la señal es de +0,78 m, la media absoluta de 1,07 m, la mediana absoluta de 1,25 m y la máxima absoluta de 3,33 m. Los puntos se proyectaron desde MAGNA-SIRGAS Origen Nacional, EPSG 9377, a longitud y latitud y luego a metros del juego. Se muestreó `cota(x,z)` en el sitio sin trasladarlo al eje más próximo. Las referencias verticales de Geocol2004 y del modelo Copernicus, así como el propio bordillo y la época, pueden aportar diferencias. Estas cifras no miden el error de toda la ciudad.

## Control de la Transversal 44

La [figura 3.14 de la página 77](https://www.barranquilla.gov.co/wp-content/uploads/2024/10/informe-unificado-afd-baq-v2.pdf#page=77) presenta el terreno a partir de LiDAR de dron. Su leyenda y sus cotas rotuladas en Miramar señalan intervalos de 2 m. La referencia general a 5 m de la página 79 no concuerda con esa figura. Se contrastó el trazado con el [ortomosaico de la figura 3.16](https://www.barranquilla.gov.co/wp-content/uploads/2024/10/informe-unificado-afd-baq-v2.pdf#page=80). Es una lectura de la ilustración, sin acceso a la nube de puntos ni al ráster original del anexo. El tramo de bajada roza el límite oriental del área de estudio y se interpreta con especial cautela.

| Eje central | Longitud | Desnivel gráfico | Desnivel del motor | Pendiente gráfica y simulada |
|---|---:|---:|---:|---:|
| Subida | 114 m | +18 m | +17,28 m | +15,8 % y +15,2 % |
| Bajada | 115 m | −18 m | −16,77 m | −15,6 % y −14,5 % |

En los ejes iniciales `15047_1064` y `41840_275` se estiman, respectivamente, unos 86 y 88 m. El juego da 84,83 y 87,39 m. Esos puntos pertenecen al eje. La posición lateral del carro puede cambiar la lectura.

Se calibró la cuadrícula impresa de 500 m con 310 píxeles entre líneas, unos 1,61 m/píxel. Se identificaron intersecciones de las curvas con el eje proyectado y se revisó su continuidad respecto de rótulos legibles. Las 18 lecturas por sentido son aproximadas y correlacionadas. Para el tramo central se tomaron nueve intervalos consecutivos visibles. Un desplazamiento de unos tres píxeles equivale a 5 m. Al permitir 5 m por extremo y una curva de 2 m en el desnivel total, la pendiente de subida puede variar entre 12,9 y 19,2 % y la magnitud de la bajada entre 12,8 y 19,0 %. Son pruebas de sensibilidad, sin interpretación estadística. Una asignación errónea de una curva entera cambiaría la cota local en 2 m.

## Prueba de ajuste

Se ensayaron nueve combinaciones sobre los [TIFF de Copernicus GLO-30](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM) de la edición existente. Se mantuvieron las correcciones viarias y las terrazas para aislar el filtrado de base. La reproducción de la malla de 32 m de Miramar coincidió al centímetro antes de variar el filtro. Se ensayaron aperturas morfológicas de 3, 4 y 5 píxeles con filtros gaussianos de sigma 0,8, 1,24 y 1,6. Para seleccionar se usaron 26 rótulos occidentales y meridionales de la figura. Se reservaron 19 rótulos de la franja norte y próxima al eje para evaluar. No se emplearon los cruces de la calzada ni GPS1 en la selección.

| Diferencia absoluta media | Instalada 4 y 1,24 | Mejor en ajuste 3 y 0,8 |
|---|---:|---:|
| Selección, 26 rótulos | 1,89 m | 1,56 m |
| Prueba, 19 rótulos | 1,27 m | 1,42 m |
| GPS1, señal individual | 1,23 m | 0,52 m |

La mejora de selección no se reproduce en el sector de prueba. En los 19 rótulos, muestrear el modelo sobre un círculo de radio 5 m en torno a cada centro produjo una amplitud media de 1,67 m. La diferencia entre filtros es pequeña frente a la incertidumbre de posición. Tampoco procede extrapolar el sesgo de GPS1 por toda la loma.

## Reproducción y alcance de uso

Las [condiciones del portal municipal, apartados 1 y 2](https://barranquilla.gov.co/condiciones-de-uso) distinguen consulta individual y reproducción para múltiples usuarios. Se presentan métricas agregadas y código de contraste. El PDF, imágenes, geometrías de curvas y datos de lectura individual quedan fuera de la distribución. Ningún dato de ese mapa alimenta la malla instalada. Para los créditos de Copernicus y OpenStreetMap, consultar RELIEVE.md.

Con Node 22 o posterior, Python con pyproj y Poppler, en una carpeta de trabajo independiente con los scripts de contraste, guardar el informe original como estudio.pdf. La variable JUEGO señala la carpeta dist/barranquilla. Los scripts escriben en la carpeta de trabajo.

```sh
python3 puntos.py estudio.pdf
node control.mjs "$JUEGO"
```

Para el contraste gráfico local, preparar las lecturas propias de la ilustración incrustada de 1004 × 1299 píxeles. La línea E 4799000 pasa por u=308 y N 2774500 por v=403, con v creciente hacia el sur. El JSON local contiene listas de ternas [u,v,cota] bajo las claves ajuste y prueba, y las ordenadas sucesivas de los cruces de curva en asc y desc, ordenadas de norte a sur desde la curva de 72 y 74 m respectivamente. Los extremos del perfil central usan los índices 1 a 10 y 0 a 9. Las observaciones manuales independientes podrían diferir. Se necesita NumPy, SciPy, tifffile e imagecodecs para la prueba opcional de filtros.

```sh
python3 lectura.py estudio.pdf /ruta/lecturas-locales.json
node lector.mjs "$JUEGO"
python3 estadisticas.py "$JUEGO"
python3 variantes.py /ruta/a/tiff "$JUEGO"
node contraste.mjs "$JUEGO"
```

Identificador SHA-256 del informe usado `60c8896c957d0137b74998c4fa4d86e98282636a3472baa67401f36e1bd2e7a5`. El de la superficie se registra en resumen.json. El contraste presupone la misma geometría y orden de los tramos OSM. Antes de reutilizarlo con otra red, revisar los identificadores.

# Torres y unidades en Miramar

## Qué se comprobó

El polígono MIRAMAR del [POT de Barranquilla](https://www.datos.gov.co/d/qui6-qeux) contenía en la edición inicial 400 centros de huella activos. De ellos, 190 carecían de número de pisos. Dentro de 75 m de alguno de los seis puntos de partida del recorrido había 31 huellas, 23 de ellas sin pisos asignados. Las distancias se miden hasta el borde más próximo de la construcción. Los seis arranques se identifican por 15047_1064, 41840_275, 14053_94, 34059_79, 13990_59 y 68904_87.

La [capa 310 de Catastro](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) contiene contorno y total de pisos por construcción. La [capa 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) contiene plantas individuales. Se cotejaron los tres recortes de la Gerencia de Gestión Catastral de Barranquilla del 27 de diciembre de 2026 con las huellas de © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). Se aplica el tratamiento de fuentes y condiciones de los datos base de Catastro y OSM del proyecto.

## Pisos por huella

`pisos_miramar.csv` documenta 36 cruces sobre el inventario de partida, 30 dentro de Miramar y otras seis en el entorno inmediato de los arranques. En 23 se conservan los contornos y se aplican estos pisos en ausencia de datos previos. Las otras 13 huellas dejaron paso a modelos con el número de plantas de su propia ficha. El número de niveles no aporta una medida directa de altura en metros.

Las huellas seleccionadas están dentro del barrio o a 185 m como máximo de una posición de inicio. Se exige al menos 98 m², cobertura por el mismo piso declarado en 310 de al menos el 50 % y menos de 3,5 % de contradicción por otros niveles. Se unen las áreas antes de calcular la proporción. Los identificadores de planta 99 y otras codificaciones fuera de 1–59 se descartan.

- **27 secuencias concordantes.** Cada planta desde la segunda hasta el piso informado cubre al menos 40 % de la huella OSM. Ninguna planta posterior supera 10 % de cobertura.
- **Ocho huellas en dos torres cerca de la carrera 44B.** Los registros 40995 y 41087 dicen 10 pisos. También se confirmó al menos 50 % de ocupación para cada planta 2–10 en sus ocho partes. Se conserva 10 como mínimo documentado. La capa 305 indica ocupación también en 11 y parte de 12. El remate exacto es incierto.
- **Una planta superior sin confirmar en 305.** En 674278639 el registro 24111 cubre 83 % de la huella y señala 16 pisos. La capa 305 mantiene la secuencia 2–15 con al menos 35 % de cobertura en cada nivel. El piso 16 proviene exclusivamente de 310.

El CSV incluye estas tres clases. La columna min305 es el mínimo de la secuencia completa 2–n, y por eso da cero en el último caso. Los identificadores municipales por nivel con solape superior a 1 m² se guardan en `testigos_305.json`.

## Sustituciones de contorno

`conjuntos.json` y `grupos.json` contienen vértices en metros en el plano del juego, x al este y z al sur, de área firmada negativa. La simplificación usa 0,13 m de tolerancia y los vértices se redondean a centímetros. Las dos fuentes presentan desfases horizontales, especialmente la pieza 41304 y el grupo 40241. Se cotejó la disposición completa de los recintos, las superficies repetidas y los pisos por separado. Las coincidencias se refieren al conjunto, sin asumir exactitud centimétrica en sus esquinas.

- [Barcelona](https://www.openstreetmap.org/way/701496877) tiene seis cuerpos de aproximadamente 251 m². Los dos adosados 41302 y 41303 sustituyen la vía 674258127. Los cuerpos 41306, 40649, 41305 y 41304 corresponden en orden a 684558429–684558432. Los cinco polígonos OSM y los seis registros 310 coinciden en 12 pisos. La capa 305 confirma 1–11. El extremo curvo se mantiene como edificio residencial.
- [Tarragona](https://www.openstreetmap.org/way/701496878) tiene cuatro pares, registros 40238–40241. Cada mitad mide unos 155,5 m². Las capas 310 y 305 concuerdan en 12 pisos. Las dos listas de cada pareja, osm y huellas, se ordenan de norte a sur. Las ocho deben sustituirse juntas para evitar cruces con los rectángulos de partida. La foto aérea de [La Revista Actual](https://www.larevistaactual.com/centro-comercial-miramar-acompana-la-vida-diaria-de-las-personas/) permite contrastar la disposición respecto al centro comercial. La placa 684556877 no está resuelta por estas capas.
- El archivo de grupos reemplaza trece huellas por nueve contornos. 40995 y 41087 agrupan cuatro piezas OSM cada una. Sus patios de más de 1 m² están en huecos. El saliente de 41087 se recorta contra el acceso 78850 con margen de 24 cm porque el polígono fuente invadía unos 2,5 m² de calzada. 41603 agrupa dos piezas. Las parejas 40639 y 40640, 40734 y 40735, 40738 y 40739 desdoblan respectivamente 684126350, 684126349 y 684124808.

La prueba conjunta sustituye 26 huellas por 23 contornos. Se comprueban sentido, validez, intersección con otros edificios, otros contornos y calzadas de la copia previa. Se admite hasta 0,01 m² de redondeo. El control geométrico no sustituye las comprobaciones de navegación y visuales en el motor.

## Repetición

Los scripts se ejecutan dentro de `preparacion/`. La carpeta temporal `entrega/` de esos scripts contiene los resultados que se revisan antes de actualizar los archivos homónimos de la carpeta superior.

Desde preparacion usar Python con NumPy y Shapely 2.2. La base local comprimida guarda el recorte anterior a las sustituciones. Se utilizan las carpetas de descarga de las tres capas catastrales, verificando sus SHA-256. Los archivos se generan en una subcarpeta entrega.

```sh
python3 recortar.py /ruta/310 /ruta/305-superiores /ruta/305-primera
python3 pisos.py
python3 conjuntos.py
python3 grupos.py
python3 comprobar.py
```

Para reconstruir también la copia previa, antes de esos pasos, ejecutar `node extraer.mjs /ruta/dist/barranquilla/datos` sobre la edición sin este suplemento y `python3 congelar.py /ruta/barrios.geojson`. Un inventario que ya contiene las sustituciones no es comparable con el original.

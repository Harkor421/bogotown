# Contraste de elevaciones con la red vertical del IGAC

## Resultados

Se compararon las cotas del terreno que usa el juego con las de la [Red de Control Vertical de Precisión del IGAC](https://mapas2.igac.gov.co/server/rest/services/geodesia/redcontrolverticaldeprecision/MapServer/0). La tabla resume las 13 señales con coordenadas calculadas dentro del distrito. Once son de primer orden con cálculo de 2024. Las otras dos tienen cálculos de 1995 y 2001. Los resultados corresponden al archivo `terreno.bin` identificado por su SHA-256 en `control_igac.json`.

|Medida en metros|Copernicus GLO-30, interpolación bilineal|Superficie del juego|
|---|---:|---:|
|Mediana de la diferencia absoluta|1,141|1,479|
|Media de la diferencia absoluta|1,617|1,523|
|Percentil 90 de la diferencia absoluta|3,428|2,076|
|Máxima diferencia absoluta|4,772|6,339|
|Diferencia media con signo|+0,318|+0,227|

El suavizado reduce los picos de edificios y árboles para la conducción. También modifica pendientes y cotas. El resumen incluye la señal 08001008 usada para situar la [corrección de la Circunvalar](CIRCUNVALAR.md). Las otras doce señales conservan sus resultados anteriores.

La mayor discrepancia del motor corresponde a 08001019, cerca del puente Pumarejo. La señal está en la zona de transición del rebaje local del agua bajo el puente. La comparación mide el suelo del juego y excluye el tablero. Cerca de Miramar, 08001008 está a 728 m del centro comercial y pasó de +5,792 m a +0,804 m. La referencia 5-AT-8, a 1.060 m, presenta −1,516 m. Las diferencias de distinto signo desaconsejan sumar una corrección vertical uniforme.

## Alcance

El recorte de coordenadas −74,89 a −74,73 grados de longitud y 10,87 a 11,08 de latitud contiene 50 señales publicadas. Se descartaron las 28 con posición horizontal aproximada. Las 22 restantes están en la tabla y 13 se sitúan dentro del [perímetro del IGAC para 08001](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1) utilizado en el informe de barrios. Las señales son escasas y están distribuidas de forma irregular. Estas diferencias puntuales no miden el error de todas las calles.

Se usa la altura de nivelación sobre el mar de cada señal y se resta de la superficie interpolada, con signo positivo cuando el juego queda más alto. No se usa la altura elipsoidal. La referencia vertical, la elevación de la señal sobre el terreno, las construcciones y las fechas de medición pueden aportar diferencias adicionales. Se utilizó el encuadre de píxel puntual de los dos COG de Copernicus. La malla cada 8 m interpola los valores de control del motor y no aumenta la resolución de la fuente. El contraste no incluye edificios, puentes, personajes ni espesor de pavimento.

La alternativa pública de mayor resolución local que se probó fue el [MDT del IGAC para Puerto Colombia](https://mapas2.igac.gov.co/image/rest/services/md/mdt08573puertocolombia/ImageServer). Su extensión rectangular abarca el centro comercial Miramar, pero los polígonos efectivos del catálogo y una consulta de muestras no proporcionaron una cota allí. Las [curvas de nivel nacionales](https://mapas.igac.gov.co/server/rest/services/carto/carto100000curvasdenivel/MapServer/0) solo devolvieron curvas de 100 m en el recorte. Estas dos fuentes se descartaron para sustituir el relieve distrital. El [estudio de la Alcaldía](https://www.barranquilla.gov.co/wp-content/uploads/2024/10/informe-unificado-afd-baq-v2.pdf#page=64) documenta un levantamiento LiDAR para el sector suroccidental. No se localizó una descarga del MDT que cubra Miramar.

## Repetición

Desde la carpeta `source/barranquilla/relieve`, ejecutar `node control_igac.mjs`. El proceso lee las señales ya preparadas de `base_control_igac.csv`, instala el binario de la edición local con `instalarTerreno` y llama a `cota(x,z)` del motor. `control_igac.csv` añade los resultados por señal. `control_igac.json` incluye los tres subconjuntos y el identificador del archivo utilizado. Si se suministra como primer argumento una ruta a otra carpeta `dist/barranquilla`, el programa usa esa edición.

Para rehacer la base, ejecutar desde la misma carpeta, usando los dos TIFF de Copernicus especificados por el proyecto y el perímetro de su informe distrital. Se requieren Python, curl, NumPy, Shapely, tifffile e imagecodecs.

```sh
python3 descargar_control.py
python3 comparar_dsm.py /ruta/a/tiff /ruta/a/distrito.geojson
node control_igac.mjs
```

Créditos de referencia al Instituto Geográfico Agustín Codazzi de Colombia. Las señales solo intervienen en la comprobación. Para la atribución y condiciones del modelo Copernicus, véase [RELIEVE.md](RELIEVE.md).

# Construcciones adicionales del distrito

Se consultó la [capa 310 de Construcción de la Gerencia de Gestión Catastral de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) el 27 de diciembre de 2026. Se incorporaron 2.416 volúmenes en 772 celdas, cada uno con una construcción catastral distinta y su número de pisos. Son candidatos cartográficos. No se ha comprobado presencialmente la vigencia de los edificios ni se conocen la altura métrica, los accesos o las fachadas exactas.

## Selección y validación

La consulta usa las construcciones vigentes y convencionales en rasante. Se cruzan los identificadores con la instantánea de 296.692 registros utilizada para calcular pisos. El filtro descarta las estructuras no convencionales, en vuelo o subterráneas. Se exige un polígono simple válido sin huecos de entre 30 y 1.200 m², con hasta 16 pisos, dentro del [perímetro de Barranquilla del IGAC](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1). Entre las 207.097 candidatas iniciales, 7.449 no tocaban ninguna de las 369.386 huellas del juego.

Los controles posteriores conservan construcciones separadas más de 70 cm de las huellas preexistentes y más de 1,25 m del borde de las vías simuladas. También se protegen zonas del juego y otros elementos de la cartografía, incluidas 433 piscinas, parques, canchas, estacionamientos, cursos de agua, líneas férreas, edificios descartados durante la compilación y reservas alrededor de lugares modelados individualmente. Estas distancias describen la geometría estructural del modelo. Las decoraciones, la vegetación automática y las diferencias temporales entre las fuentes pueden requerir ajustes en sitio.

Se aplica un retranqueo de 18 cm para evitar que el redondeo a decímetros desborde la construcción original. Se descartan contornos deformados, demasiado pequeños o estrechos, muy alargados o con más de 32 vértices. Se conserva solo lo que permanece estrictamente dentro del polígono fuente. Entre los 3.280 candidatos que pasan la comprobación de interferencia con otras construcciones catastrales, se eligen los 2.416 que permiten orientar una fachada de al menos 2,7 metros hacia un eje de circulación a menos de 55 metros, con visibilidad geométrica directa entre la pared y la vía. Se incluyen ejes peatonales. Esto determina una orientación probable para la fachada.

Al abrir de nuevo el binario generado, el compilador comprueba el signo negativo del área en el plano x,z, los límites del rectángulo orientado, la unicidad de los identificadores, los pisos, la celda y el índice del frente. Repite los controles de contención, ausencia de cruces entre añadidos y distancias de seguridad frente a vías, obstáculos y edificios del juego.

## Reproducir

En la carpeta de los scripts de Catastro, usar el entorno indicado en CATASTRO.md. La variable `mapa` apunta a la carpeta de datos compilados del juego. La primera orden del siguiente bloque se puede omitir si ya existe la instantánea catastral. El archivo de entrada `completo.ndjson` debe corresponder al mismo extracto OSM que se compiló para el juego. La primera ejecución de informe_barrios.py aporta el polígono distrital. Una vez integrado el complemento, ejecutar el informe de nuevo para incluir sus volúmenes en el desglose.

```sh
mapa=../../../dist/barranquilla/datos
python3 descargar_catastro.py datos
python3 informe_barrios.py "$mapa" final
python3 complemento.py completo.ndjson "$mapa" datos final
cp final/complemento.bin "$mapa/"
python3 informe_barrios.py "$mapa" final
```

El complemento está comprimido con gzip y contiene JSON con grupos por celda. Cada registro guarda en orden el identificador catastral de la construcción, el número de pisos, el centro x,z, el ancho y el fondo en decímetros, el ángulo codificado en múltiplos de π/256, el índice de la arista elegida como frente y un anillo de coordenadas x,z en decímetros absolutos sin repetir el cierre. La celda se calcula como `floor(x / 2560) × 1000 + floor(z / 2560)` con las coordenadas del centro en decímetros. Los identificadores son propios de la capa 310 y se mantienen separados de los de OpenStreetMap.

## Créditos

Gerencia de Gestión Catastral de Barranquilla. Adaptación de datos abiertos por selección espacial, reproyección, retranqueo, simplificación, orientación y compresión bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), según la [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). Se emplearon los contornos, vías y zonas de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) como referencia para excluir zonas ocupadas y estimar orientaciones. Cartografía de referencia del IGAC para la selección territorial. Los datos de origen, las comprobaciones y límites del cruce quedan en diagnostico_complemento.json y cobertura.json.

## Segundo cruce de piezas

El [segundo suplemento](TORRES_EXTRA.md) añade 86 piezas de 79 identificadores. El número de pieza distingue dos torres de un mismo objeto.

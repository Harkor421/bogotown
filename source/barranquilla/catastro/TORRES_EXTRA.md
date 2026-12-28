# Piezas con pisos contrastados en dos capas de Catastro

El segundo suplemento independiente añade 86 volúmenes de 79 construcciones catastrales del distrito en 22 celdas del juego. De ellos, 78 tienen al menos cinco plantas y 14 son componentes de conjuntos con varias piezas. Los más altos tienen 17, 16 y 16 plantas. El informe distingue la cifra de volúmenes y el número de objetos catastrales porque un solo objeto puede agrupar varios cuerpos separados.

## Procedencia y selección

Se usó la instantánea del 27 de diciembre de 2026 de las capas municipales [Construcción, 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) y [Unidad de construcción, 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305). El proceso parte de la misma delimitación del [IGAC](https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1) y de los mismos datos de referencia que el primer suplemento.

1. Se separan los polígonos de cada construcción vigente, convencional y en rasante. Se filtran por el límite distrital, entre 2 y 35 pisos en la capa 310, sin huecos y entre 45 y 3.200 m² por polígono. El filtro excluye todo objeto ya presente en el primer suplemento y el objeto 40423 correspondiente al conjunto del Hampton, modelado por separado.
2. Se exige conservar más de 70 cm a las huellas compiladas, más de 1,25 m al borde de las vías y más de un metro a los obstáculos y las reservas de hitos. Se consideran 369.386 huellas, las 2.416 piezas del primer suplemento y las áreas protegidas descritas en COMPLEMENTO.md. Se añaden reservas alrededor del Hampton, Panorama, Parque Alegra, Único, Metrocentro, Gran Centro y cuatro torres del norte.
3. El retranqueo de 18 cm se redondea a decímetros y se verifica que cada resultado quede estrictamente dentro de su pieza original y libre de las otras. Se descartan polígonos deformados, con más de 64 vértices, lados del rectángulo envolvente fuera de 4,5–80 m o de baja ocupación de dicho rectángulo. En conjuntos de al menos ocho pisos también se excluyen piezas de menos de 100 m² o ancho menor de ocho metros, que podrían representar apartamentos separados por pasillos.
4. El número de pisos se contrasta para cada pieza por separado. Una unidad de la capa 305 debe quedar al menos un 80 % dentro de ella y sin otra pieza candidata que cubra el 20 %. La unión de las unidades válidas se calcula en cada nivel. Desde la segunda planta hasta la última descrita en 310 se exige una secuencia sin saltos, cobertura mínima del 65 % por planta y mediana del 70 %. Una unidad superior que invada más de 0,5 m² también descarta el caso. De los candidatos, 121 superaron el contraste.
5. La orientación de la fachada se infiere desde una arista de al menos 2,7 m hacia un eje vial visible a un máximo de 55 m. Así quedaron 86 piezas. Se leen de nuevo los datos serializados y se revisan los identificadores, celdas, orientación, dimensiones, contención y ausencia de solapamientos.

Las dos capas pertenecen al mismo Catastro, por lo que pueden compartir desactualizaciones. El número de pisos es una coincidencia cartográfica. La altura en metros, las entradas y el aspecto de cada fachada siguen siendo estimaciones.

## Formato y reproducción

El archivo `torres_extra.bin` es JSON comprimido con gzip y agrupado por celda. Repite los nueve campos de `complemento.bin` y añade un décimo entero, el número de pieza en el orden del polígono de origen a partir de 1. La clave única es la pareja de identificador de construcción y número de pieza. Varias filas pueden compartir el mismo identificador catastral. Se deben concatenar los grupos de una misma celda sin sobrescribir las filas del otro suplemento.

Se necesitan las carpetas `datos` y `unidades` con las dos instantáneas indicadas en CATASTRO.md, el extracto original de OSM, `distrito.geojson` en `final` y el primer complemento instalado en los datos del juego. La última orden requiere la capa de comercios.

```sh
mapa=../../../dist/barranquilla/datos
python3 torres_extra.py completo.ndjson "$mapa" datos unidades final
cp final/torres_extra.bin "$mapa/"
python3 informe_barrios.py "$mapa" final
python3 cobertura_comercios.py "$mapa" final
```

El archivo `diagnostico_torres_extra.json` guarda recuentos y huellas de las entradas. El informe territorial cuenta el centro de cada volumen una vez, con una columna independiente para las piezas nuevas. La comprobación de proximidad de los lugares calcula la distancia horizontal a una huella o a su interior. No asigna una tienda a un edificio. Ninguno de estos recuentos incorpora como volúmenes adicionales los hitos modelados por separado en tiempo de ejecución.

## Créditos

Gerencia de Gestión Catastral de Barranquilla. Adaptación por selección, separación de geometrías, reproyección, contraste de niveles, retranqueo, simplificación, orientación y compresión bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), según la [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). Se usó cartografía de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) para la comprobación espacial. La selección territorial usa el límite de Barranquilla del IGAC. La comprobación de proximidad usa la capa de Overture Maps Foundation, edición 2026-12-16.0, con los créditos y licencias de COMERCIOS.md.

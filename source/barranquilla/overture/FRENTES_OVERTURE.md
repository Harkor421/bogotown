# Cinco frentes comerciales de Barranquilla

Las cinco vinculaciones de `frentesOverture.js` conservan los puntos de búsqueda originales y permiten usar el nombre de Overture Places solo en el borde seleccionado de la huella. El índice de borde empieza en cero y se refiere al anillo que devuelve `lotes(m)`, después de ordenar los vértices. La dirección y el giro se contrastaron con la publicación de cada operador el 27 de diciembre de 2026. La ubicación exacta de la entrada, el diseño del aviso y su vigencia presencial siguen sin comprobarse.

| Establecimiento y referencia | Dirección publicada | Vía OSM | Borde | Largo del frente | Distancia del punto al límite de la huella |
|---|---|---:|---:|---:|---:|
| [ibis budget Barranquilla, Accor](https://all.accor.com/hotel/A015/index.es.shtml) | Carrera 50 #84-82 | [697040425](https://www.openstreetmap.org/way/697040425) | 2 | 17,45 m | 2,14 m |
| [Summit Adventure Park](https://summitbarranquilla.com/contactanos/) | Carrera 74 #76-110 | [685076676](https://www.openstreetmap.org/way/685076676) | 1 | 17,90 m | 5,47 m |
| [Hotel Costa Linda](https://costalindahotel.com/ubicacion/) | Calle 70 #47-37 | [732268600](https://www.openstreetmap.org/way/732268600) | 11 | 16,95 m | 1,43 m |
| [Hotel Barahona 72](https://www.barahona72.com/) | Carrera 49 #72-19 | [778607867](https://www.openstreetmap.org/way/778607867) | 0 | 21,11 m | 2,82 m |
| [Restaurante La Casa de Doris](https://restaurantelacasadedoris.ola.click/) | Carrera 45 #60-14 | [674047985](https://www.openstreetmap.org/way/674047985) | 4 | 14,68 m | 2,40 m |

Accor publica también un punto GPS, que se encuentra dentro de la misma huella que el de Overture. La [Alcaldía de Barranquilla](https://visit.barranquilla.gov.co/planes/summit-adventure-park) documenta el uso recreativo de Summit. La [guía Petit Futé](https://www.petitfute.es/v54109-barranquilla/c1165-restaurants/1788457-la-casa-de-doris.html) confirma también la dirección de La Casa de Doris. La etiqueta `theme_park` conserva el uso de Summit. La categoría de la nave en el modelo proviene de la geometría del juego.

## Criterios

De los 872 puntos de la capa comercial, 330 estaban dentro de un único contorno OSM compilado. El primer filtro por área, confianza, otros lugares cercanos, direcciones completas, visibilidad y orientación dejó 74 candidatos a revisión. Se eligió una muestra pequeña, sin pretender agotar los candidatos.

- La ficha no tiene otro nombre en el juego. No hay un segundo comercio de la selección de 872 puntos en el polígono ni a 14 m de él. No hay puntos de la lista de lugares OSM del juego dentro del polígono o a 1 m. En la capa original de Overture solo el lugar elegido supera 0,65 de confianza dentro del polígono ampliado un metro.
- Cada punto elegido supera 0,96 de confianza y queda a más de 1,4 m del límite de una única huella. Su proyección ortogonal sobre la fachada conserva un margen lateral de al menos 2,8 m respecto de ambos extremos. El punto está a 9 m o menos del segmento.
- El borde ya compilado mira hacia el eje de la vía de la dirección, a menos de 13 m del centro del borde, sin atravesar otra huella. El coseno de la dirección exterior respecto al eje supera 0,99. La distancia de referencia de la placa desde la vía transversal cae en el intervalo de distancias de los extremos del frente, con una tolerancia de 3 m. Es una prueba de coherencia y no reemplaza una georreferenciación de la puerta. En Costa Linda la diferencia respecto del extremo más próximo fue de 2,34 m.
- Se excluyeron zonas de centros comerciales o de hitos especiales y se comprobaron por separado las referencias de cada local. La revisión de [Varadero](https://varaderoco.com/sedes/) encontró otra ficha de restaurante en la misma huella. En [Nissan Prado](https://www.nissan.com.co/vitrinas.nissan-prado.html) el intervalo del frente no coincidía suficientemente con la placa. Para Dorado Plaza Alto Prado, la [guía turística del distrito](https://www.barranquilla.gov.co/wp-content/uploads/2025/02/eventos-y-negocios.pdf#page=7) y el [documento del operador](https://www.doradoplaza.com/recursos/rnt/RNT-87854.pdf) discrepan en la placa. Esos casos no se vincularon a una fachada.

## Reproducir las comprobaciones

Conservar los tres archivos de auditoría junto a esta nota en la carpeta de Overture. El archivo de datos de ejecución, `frentesOverture.js`, debe estar en la misma carpeta que `geografia.js`. El primer comando requiere el entorno descrito en COMERCIOS.md, el mismo extracto de OSM, la caché de Overture y su perímetro distrital. Si se omite el último argumento del programa de Python, se comprueban las dos capas ya compiladas sin contrastar los puntos anteriores al filtrado de Overture.

```sh
juego=../../../dist/barranquilla
python3 contrastar_frentes.py "$juego/datos" completo.ndjson cache > resultado.json
diff auditoria_frentes.json resultado.json
node --experimental-default-type=module prueba_frentes.mjs "$juego"
```

La prueba de Node lee los datos locales mediante `cargar()` y recorre todos los `lotes(m)`. Contrasta los cinco identificadores OSM y GERS, el índice del borde, su punto medio, longitud y orientación. La selección es una lista explícita revisada. Al cambiar la geometría o los lugares se debe repetir la revisión antes de elegir otra ficha.

## Fuentes y licencias

Las direcciones comerciales se consultaron como referencia. No se incorporaron imágenes, logotipos ni perfiles de las páginas de los operadores. Los nombres y puntos los aporta [Overture Maps Foundation, edición 2026-12-16.0](https://stac.overturemaps.org/2026-12-16.0/places/place/collection.json), con los créditos de COMERCIOS.md y el texto íntegro de [CDLA Permissive 2.0](https://cdla.dev/permissive-2-0/) incluido en la distribución. Los contornos, vías e identificadores OSM corresponden a [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

# Miramar Plaza, Transversal 44 n.º 104-530

El centro empresarial y comercial se encuentra en la esquina de la Circunvalar y el corredor de la Transversal 44. En esta manzana el recinto [1577244815 de OpenStreetMap](https://www.openstreetmap.org/way/1577244815) mide 2.347,54 m² proyectados. La superficie del lote que publica la constructora es 2.363,15 m². La diferencia es del 0,66 %. El [Centro Comercial Miramar de la carrera 43](MIRAMAR.md) tiene otra dirección y otra visita.

## Qué se pudo comprobar

El [informe de sostenibilidad de Marval de 2023, página 82 del PDF](https://marval.com.co/wp-content/uploads/2024/04/INFORME-DE-SOSTENIBLIDAD-2023-DIGITAL.pdf#page=82) describe tres plantas comerciales y cinco de oficinas sobre ellas. También documenta estacionamientos de visitantes en la plataforma exterior y en el primer sótano, y de oficinas en el segundo sótano.

La [fotografía aérea publicada por Natalia Sarmiento Gómez el 1 de septiembre de 2025](https://es.linkedin.com/posts/natalia-sarmiento-g%C3%B3mez-40730211a_miramarplaza-barranquilla-localescomerciales-activity-7368322714299809792-MNdS) muestra el edificio ya construido. La [oferta comercial, página 12](https://cdnc.heyzine.com/files/uploaded/v3/774b93ee21eeebebb82e01aea9c824a87a9eb19c-3.pdf#page=12) usa la misma vista. Permite distinguir la torre del lado de Circunvalar, las franjas blancas verticales, el muro cortina, el testero oscuro con el nombre del conjunto, el volumen bajo en escuadra, la marquesina sobre las plazas de estacionamiento y los equipos de las cubiertas. Las imágenes se usaron para interpretar esos rasgos.

* El [censo distrital de farmacias de septiembre de 2025, registro 1396](https://barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/10/censo-de-establecimientos-barranquilla-corte-30-sept-2025.pdf#page=34) identifica a Farmatodo en el local 101 de Transversal 44 n.º 104-530.
* Los puntos de [D1](https://www.openstreetmap.org/node/14363310726) y [Farmatodo](https://www.openstreetmap.org/node/14363310727) se encuentran dentro de la pieza occidental. La presentación de 2025 confirma ambas marcas y el gimnasio.
* [Smart Fit Miramar Plaza](https://www.smartfit.com.co/sedes/miramar-plaza) confirma la misma dirección. Sus imágenes interiores muestran ventanales altos. Se priorizó esa dirección y la del censo frente a la mención de la Transversal 43 en la [crónica local](https://www.ruedalaeconomia.com/2025/01/04/miramar-un-barrio-estrategico-con-todo-cerca/).

## Cambios en la planta y en la altura

La versión anterior representaba tres volúmenes aislados de 6 m. La foto muestra un conjunto continuo con un patio abierto. La construcción municipal [310 n.º 294932](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310/query?objectIds=294932&outFields=objectid%2Ctotal_pisos&returnGeometry=true&outSR=4326&f=geojson) registra dos pisos en un rectángulo parcial, y las [unidades de la capa 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305/query?objectIds=573298%2C573299%2C587184%2C587185&outFields=objectid&returnGeometry=true&outSR=4326&f=geojson) consultadas aportan piezas de los niveles 1, 2 y 5. Esos registros no describen todos los niveles del conjunto. Para la altura se utilizaron los ocho pisos publicados por Marval y las proporciones de la fotografía.

| Pieza | Planta en el juego | Pisos | Altura estimada hasta la cubierta |
|---|---:|---:|---:|
| [Torre occidental 1577244812](https://www.openstreetmap.org/way/1577244812) | 328,99 m², original | 8 | 30,80 m |
| [Conector 1577244813](https://www.openstreetmap.org/way/1577244813) | 326,20 m², ajustada | 3 | 14,10 m |
| [Ala oriental 1577244814](https://www.openstreetmap.org/way/1577244814) | 433,50 m², original | 3 | 14,10 m |

El conector original de 531,20 m² atravesaba la zona de estacionamiento. Se alineó el frente con la esquina interior del ala oriental y se prolongaron los extremos hasta las medianeras laterales. La diferencia geométrica retira 262,96 m² del perímetro anterior y añade 57,95 m² en las uniones. El contorno resultante es una reconstrucción visual con un margen de varios metros. El patio se puede recorrer. Las tres piezas quedan dentro del predio cartografiado y sus superficies no se solapan. El edificio más cercano a la calzada deja unos 3,77 m hasta el borde estimado.

Las cubiertas comparten una referencia de 38,659 m en el sistema de altura del juego. Los zócalos, puertas, plazas y jardineras siguen la pendiente. El modelo solo representa los exteriores. La posición de la entrada rodada lateral, las plazas, los accesos a las tiendas, los carteles, los marcos de los vidrios y los equipos se estimaron por proporción. Los dos sótanos quedan bajo la rasante y no son transitables. Los avisos de los tres comercios ayudan a identificarlos, sin asignarles superficies interiores ni afirmar que las marcas ocupen exactamente esos paños. La geometría de Miramar Plaza no contiene fotos ni archivos de marca.

## Visitas y controles

| Vista | Enlace relativo | x | z | Separación de la calzada |
|---|---|---:|---:|---:|
| Accesos de Farmatodo y D1 | `?lugar=osm_-18004_1577244812` | −4504,97 | −749,90 | 5,37 m |
| Torre y patio | `?lugar=osm_-18003_1577244813` | −4503,85 | −735,60 | 0,93 m |
| Directorio frente a la Transversal 44 | `?lugar=osm_-18003_1577244814` | −4452,97 | −742,69 | 4,73 m |

Para revisar el contorno desde arriba se añade `&vista=aerea`. La pieza central mantiene la clave de su celda original. Se verificó el paso sin colisión por el patio, la ausencia de solapamientos en una muestra de 8.884 puntos interiores, la continuidad de niveles y la estabilidad de las tres llegadas en Chrome. Se probaron también los accesos comerciales en emulación táctil y el letrero de texto cuando falta el archivo de marcas.

Las bases proceden de © colaboradores de OpenStreetMap, [ODbL](https://www.openstreetmap.org/copyright), y de la [Gerencia de Gestión Catastral de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer). Los cambios de volumen son locales al juego.

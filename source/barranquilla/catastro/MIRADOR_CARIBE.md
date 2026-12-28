# Mirador del Caribe

Las tres torres del [recinto 948301982](https://www.openstreetmap.org/way/948301982) están entre la [calle 96](https://www.openstreetmap.org/way/106457698) y una fila de edificaciones bajas. OpenStreetMap indica calle 96 #44-65. Coinciden la dirección y el nombre en la [ficha del conjunto](https://www.waze.com/es/live-map/directions/mirador-del-caribe-calle-96-44-65-barranquilla?to=place.w.186908782.1868891212.7370998) y en la [publicación de González y Cía.](https://www.gonzalez-cia.com/apartamento-en-barrio-tabor-105-m%C2%B2-en-piso-10-a-solo-4-285-714-el-metro-cuadrado/). El POT sitúa los centros en Miramar. Al mirar desde la acera opuesta se puede leer El Tabor, que es también el nombre empleado en algunas publicaciones.

## Plantas y pendientes

| Vía OSM | Construcción 310 | Centro x, z en metros | Niveles | Desnivel del contorno |
|---|---:|---|---:|---:|
| [684803946](https://www.openstreetmap.org/way/684803946) | 40918 | −3341,4 y −552,7 | 11 | 1,76 m |
| [684803947](https://www.openstreetmap.org/way/684803947) | 40917 | −3367,0 y −550,2 | 11 | 1,92 m |
| [684803948](https://www.openstreetmap.org/way/684803948) | 40916 | −3394,3 y −548,3 | 11 | 1,86 m |

La [capa 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) aporta los tres polígonos, de aproximadamente 203,6 m² cada uno. La unión por piso de las unidades de la [capa 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) cubre la construcción en los 33 niveles comprobados. Hay dos registros de aproximadamente 106 y 98 m² por planta ordinaria. En el piso once figura también una unidad de unos 79 m² que se superpone a las demás. Se evita sumar superficies solapadas. Una publicación de venta menciona un décimo piso. Los once niveles usados en las tres torres proceden de las fuentes municipales. No se conoce la numeración física de cada torre, de modo que las tres se identifican por el mismo nombre de conjunto.

El juego conserva cada centro OSM porque la posición de los tejados y la planta a ras de suelo tienen un desfase sistemático. Los contornos locales se obtienen restando el centroide del polígono municipal y redondeando al centímetro. Se ha suprimido un punto separado por menos de tres centímetros de su vecino y se conservan los arcos. La forma se traslada al centro de juego sin girar, escalar ni desplazar el edificio. Es una alineación estimada. La comprobación de las [series de edificios altos](PISOS_ALTOS.md) dio como máximo 1,03 m de diferencia al predecir la traslación a partir de los otros dos miembros. En cada lote, `b.huellaOSM` conserva la planta rectangular anterior y `b.huella` usa los 44 vértices también para la cubierta y las colisiones. La cota se toma en el entrante sur, con ocho centímetros de margen en el umbral. Los cimientos se prolongan hasta el terreno mediante la función del motor.

## Fachadas y evidencia

La [fotografía de los muros laterales](https://www.gonzalez-cia.com/wp-content/uploads/2026/08/f0c98722-9e9b-4aa5-8455-13bcddab3c80-300x225.jpg.webp) y la [vista desde el patio](https://www.gonzalez-cia.com/wp-content/uploads/2026/08/WhatsApp-Image-2026-07-31-at-9.13.17-PM-300x225.jpeg.webp) muestran ladrillo a la vista, tramos ciegos y curvas claras de balcón. La [vista hacia el exterior](https://www.gonzalez-cia.com/wp-content/uploads/2026/08/770e30a1-4473-4f00-929d-8fe0269646ad-300x225.jpg.webp) permite apreciar la barandilla metálica, el borde bajo de color crema y la losa. Se usaron como referencias visuales. Las fotografías y el contenido del anuncio pertenecen a sus titulares y no se distribuyen con el modelo.

Se dibujan cuatro tramos curvos sobre la forma de cada planta. La localización exacta de cada ventana o balcón, los tonos, las carpinterías, el umbral, el ritmo de la planta baja y la cubierta plana son interpretaciones. El acceso del recinto tiene una [vía de servicio](https://www.openstreetmap.org/way/1005788887) al oeste. La [piscina](https://www.openstreetmap.org/way/948301981) está al este. El emplazamiento de las entradas individuales de las torres es aproximado.

## Prueba

La prueba comprueba que se mantengan las referencias de altura y la planta de cada torre en el horizonte. Valida los índices de malla, el área de cada cubierta, las colisiones, el umbral, la separación a las vías y a los otros edificios y la continuidad de los muros hasta el suelo con tres rayos por borde y nivel de detalle. En la copia ensayada pasaron 792 rayos y seis cubiertas. El menor margen a calzada o vía de servicio fue de 1,85 m, y la distancia mínima a otros edificios fue de 4,16 m.

Desde el directorio de esta prueba, usar la ruta raíz del juego como argumento. El archivo intermedio se obtiene con `extraer_altas.py` como explica [PISOS_ALTOS.md](PISOS_ALTOS.md).

```sh
python3 contornos_mirador.py resultado_altos/altas.npz
node prueba_mirador.mjs ../../..
node prueba_altos.mjs ../../..
```

En la acera oriental se probó la cámara peatonal `{x:-3321,z:-525,a:-.84,elevacion:-.364,aPie:true}`. La vista desde el oeste se comprobó con `{x:-3405,z:-513,a:.57,elevacion:-.31,aPie:true}`. Se puede examinar la planta central con `?lugar=osm_-14003_684803947&vista=aerea`.

Datos abiertos de la Gerencia de Gestión Catastral de Barranquilla, consultados el 27 de diciembre de 2026, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). Plantas, identificadores y vías de © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Las modificaciones comprenden proyección, centrado local, redondeo y modelado de las fachadas.

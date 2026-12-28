# Firenze y la pendiente de Miramar

El conjunto de la carrera 42F #99A-46 corresponde al [recinto 968843054 de OpenStreetMap](https://www.openstreetmap.org/way/968843054). Su [manual de propietario de 2020](https://es.scribd.com/document/745449453/Manual-Del-Propietario-Firenze), apartados 2.1 y 2.2, describe tres torres de diez pisos y cinco de seis. El [plano de Multihomes](https://multihomes.co/wp-content/uploads/2023/10/Presentacion-Firenze-MH.pdf#page=6) sitúa las ocho torres en tres filas y el acceso al sur. Los dos grupos coinciden con los niveles inferidos de las construcciones 305 y 310. La [revisión de torres altas](../catastro/PISOS_ALTOS.md) conserva el diagnóstico previo a identificar las tres torres por nombre.

| Torre según plano | Contorno OSM | Plantas |
|---|---|---|
| T1, T2, T3 | 1463463002, 1463463001, 1463463000 | 10 |
| T4, T5 | 1463462999, 1463463003 | 6 |
| T6, T7, T8 | 1463462998, 1463462997, 1463462996 | 6 |

Se conservan los anillos de 36 vértices y el de 28 en T5. Los acabados se interpretan a partir de las imágenes de proyecto de las páginas 3, 8 y 10. Las caras largas alternan bandas, ventanales y balcones con dos clases de baranda. Las caras cortas son predominantemente ciegas. El saliente, las luces, los colores y la distribución exacta de las ventanas no se han medido en la obra terminada. Los 3,12 m por planta son una convención del juego.

## Base y espacios abiertos

La superficie de referencia cruza la cara de acceso de T2 unos 2,50 m por encima del centro. Cada torre se apoya a una altura común para toda su planta. Se muestrean las esquinas y los cortes de las aristas con las tres familias de lados de la malla de terreno. Se eleva la base para que el mayor soterramiento sea de 35 cm. La cimentación cierra el desnivel hacia el lado bajo. El dibujo lejano, las colisiones y la cámara aplican el mismo desplazamiento. La [portería escalonada](PORTERIA_FIRENZE.md) recibe un tratamiento independiente. El terreno del modelo y la cota real de cada puerta pueden diferir.

Las posiciones relativas de piscina y cancha se estiman a partir de la planta de proyecto. También aparecen entre los servicios del [anuncio de vivienda](https://www.fincaraiz.com.co/apartamento-en-arriendo-en-miramar-barranquilla/194339357). La piscina se divide en dos vasos. La cancha se interpreta con dos canastas. Los senderos, la jardinería y el urbanismo entre torres siguen incompletos. Se nivelan dos superficies interiores con transición de 6 m, independientes de los 340 vasos previos. La referencia se toma en el punto medio entre las cotas extremas de los vértices de apoyo. La malla previa daba 93,84–96,43 m junto a la piscina y 89,96–92,74 m en la cancha. Las superficies niveladas quedan en 95,14 y 91,35 m respectivamente. Son estimaciones locales. Las calles perimetrales mantienen sus cotas. El modelo no incluye una medición del fondo de la piscina.

Para llegar a la carrera 42F se usa `?lugar=residencia-968843054`. Añadir `&vista=aerea` muestra el conjunto. Para ir al patio de T3 usar `?lugar=osm_-15001_1463463000` y para ir a la cancha de T1 usar `?lugar=osm_-15000_1463463002`. Los puntos se refieren al espacio virtual y no indican entrada pública al conjunto.

## Reproducción

Desde la raíz, usar el [orden de construcción del terreno](../relieve/RELIEVE.md). Tras cargar el modelo, las siguientes pruebas verifican las cotas, las bases y los pasos de portería.

```sh
node source/barranquilla/relieve/firenze.mjs
node source/barranquilla/relieve/prueba_terrazas.mjs
node source/barranquilla/miramar/prueba_firenze.mjs
node source/barranquilla/miramar/prueba.mjs
```
